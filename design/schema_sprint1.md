# Database Schema Design - Sprint 1

## Bảng: `profiles`
Quản lý thông tin người dùng và xác thực do hệ thống tự xây dựng thay vì dùng Supabase Auth nguyên bản.

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|---|---|---|---|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | ID duy nhất của user |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL | Email đăng nhập |
| `password_hash` | VARCHAR(255) | NOT NULL | Mật khẩu đã được mã hóa bằng bcrypt |
| `full_name` | VARCHAR(100) | NOT NULL | Họ và tên hiển thị |
| `avatar_url` | TEXT | NULL | Link ảnh đại diện (Supabase Storage) |
| `bio` | TEXT | NULL | Tiểu sử ngắn, sở thích thời trang |
| `role` | VARCHAR(20) | DEFAULT 'user' | Vai trò (user, admin) |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Thời gian tạo tài khoản |
| `updated_at` | TIMESTAMPTZ | DEFAULT NOW() | Thời gian cập nhật cuối cùng |

## Indexes & Constraints
- **Index**: Tạo index `idx_profiles_email` trên cột `email` để tăng tốc độ truy vấn khi đăng nhập.
- **Constraint**: `role` chỉ được nhận giá trị `'user'` hoặc `'admin'`.

## Storage: `avatars`
- **Bucket**: `avatars`
- **Access**: Public Read (Ai cũng có thể xem ảnh đại diện của user).
- **Upload**: Thực hiện thông qua Backend Node.js sử dụng `service_role` key sau khi đã xác thực JWT của user, nhằm bảo mật tuyệt đối.
