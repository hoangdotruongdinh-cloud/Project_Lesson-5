import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { supabase } from '../config/supabase.js';

export const register = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        if (!fullName || !email || !password) {
            return res.status(400).json({ message: 'Vui lòng điền đầy đủ thông tin.' });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: 'Mật khẩu phải có ít nhất 6 ký tự.' });
        }

        const { data: existingUser } = await supabase
            .from('profiles')
            .select('id')
            .eq('email', email)
            .single();

        if (existingUser) {
            return res.status(400).json({ message: 'Email này đã được sử dụng.' });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const { data: newUser, error: insertError } = await supabase
            .from('profiles')
            .insert([
                { full_name: fullName, email, password_hash: passwordHash }
            ])
            .select('id, full_name, email, role')
            .single();

        if (insertError) {
            console.error('Insert Error:', insertError);
            return res.status(500).json({ message: 'Lỗi khi tạo tài khoản trên Database.' });
        }

        res.status(201).json({ 
            message: 'Đăng ký thành công!',
            user: newUser
        });
    } catch (error) {
        console.error('Server Register Error:', error);
        res.status(500).json({ message: 'Lỗi server nội bộ.' });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Vui lòng điền email và mật khẩu.' });
        }

        const { data: user, error } = await supabase
            .from('profiles')
            .select('id, email, password_hash, full_name, role, avatar_url')
            .eq('email', email)
            .single();

        if (error || !user) {
            return res.status(401).json({ message: 'Email hoặc mật khẩu không chính xác.' });
        }

        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(401).json({ message: 'Email hoặc mật khẩu không chính xác.' });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET || 'your_super_secret_jwt_key_here',
            { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
        );

        delete user.password_hash;

        res.status(200).json({
            message: 'Đăng nhập thành công!',
            token,
            user
        });
    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Lỗi server nội bộ.' });
    }
};

export const getProfile = async (req, res) => {
    try {
        res.status(200).json({ message: 'Profile API placeholder' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
