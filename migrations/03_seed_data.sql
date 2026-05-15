-- Mật khẩu mẫu đã được hash bằng bcrypt cho chuỗi "Password123"
-- Dùng $2a$10$vI8aWBnW3fID.ZQ4/zo1G.q1lRps.9cGLcZEiGDMVr5yUP1KUOYTa

INSERT INTO public.profiles (id, email, password_hash, full_name, role, bio)
VALUES 
    (uuid_generate_v4(), 'admin@lumiere.com', '$2a$10$vI8aWBnW3fID.ZQ4/zo1G.q1lRps.9cGLcZEiGDMVr5yUP1KUOYTa', 'Admin System', 'admin', 'System Administrator of LUMIÈRE.'),
    (uuid_generate_v4(), 'fashionista@lumiere.com', '$2a$10$vI8aWBnW3fID.ZQ4/zo1G.q1lRps.9cGLcZEiGDMVr5yUP1KUOYTa', 'Emma Fashion', 'user', 'Love mixing vintage with modern.'),
    (uuid_generate_v4(), 'user2@lumiere.com', '$2a$10$vI8aWBnW3fID.ZQ4/zo1G.q1lRps.9cGLcZEiGDMVr5yUP1KUOYTa', 'John Minimalist', 'user', 'Less is more. Monochromatic styles only.')
ON CONFLICT (email) DO NOTHING;
