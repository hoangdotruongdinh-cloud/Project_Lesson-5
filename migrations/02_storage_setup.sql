-- Khởi tạo bucket 'avatars' nếu chưa tồn tại
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

-- Policy: Cho phép mọi người truy cập công khai để đọc file trong bucket avatars
CREATE POLICY "Avatar images are publicly accessible"
ON storage.objects FOR SELECT
USING ( bucket_id = 'avatars' );

-- Lưu ý: Việc thêm/xóa file trong bucket này sẽ được backend 
-- quản lý trực tiếp bằng Service Role Key nên bỏ qua việc định nghĩa policy 
-- cho các hành động INSERT/UPDATE/DELETE.
