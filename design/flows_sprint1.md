# Flow Thiết kế - Sprint 1 (Auth & Profile)

Tài liệu này phác thảo các luồng hoạt động (flows) tối ưu cho tính năng Xác thực và Hồ sơ cá nhân.

## 1. Luồng Đăng ký (Register Flow)
*Tối ưu:* Tránh Auto-login ngay sau khi đăng ký để người dùng có thói quen nhập mật khẩu. Backend sẽ đảm nhận mã hóa mật khẩu trước khi lưu.

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant DB as Database (Supabase)

    User->>Frontend: Nhập Email, Password, Full Name
    Frontend->>Frontend: Validate dữ liệu (email format, password length)
    Frontend->>Backend: POST /api/auth/register {email, password, fullName}
    Backend->>DB: Kiểm tra email tồn tại (SELECT)
    alt Email đã tồn tại
        DB-->>Backend: Return User
        Backend-->>Frontend: 400 Bad Request (Email exists)
        Frontend-->>User: Hiển thị lỗi
    else Email hợp lệ
        Backend->>Backend: Băm (Hash) Password bằng bcrypt
        Backend->>DB: INSERT INTO profiles
        DB-->>Backend: Return Success
        Backend-->>Frontend: 201 Created
        Frontend-->>User: Thông báo thành công & Chuyển hướng sang trang Login
    end
```

## 2. Luồng Đăng nhập (Login & JWT Flow)
*Tối ưu:* Sử dụng JWT Access Token, lưu trữ tại `localStorage` ở Frontend và tự động đính kèm vào Header `Authorization: Bearer <token>` thông qua Axios Interceptors.

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant DB as Database (Supabase)

    User->>Frontend: Nhập Email, Password
    Frontend->>Backend: POST /api/auth/login {email, password}
    Backend->>DB: Truy vấn user theo email (SELECT)
    DB-->>Backend: Return Profile data + password_hash
    Backend->>Backend: So sánh Password với password_hash (bcrypt.compare)
    alt Password Sai / User Không tồn tại
        Backend-->>Frontend: 401 Unauthorized
        Frontend-->>User: Hiển thị lỗi
    else Password Đúng
        Backend->>Backend: Tạo JWT Token (chứa user_id)
        Backend-->>Frontend: 200 OK + JWT Token + User Info
        Frontend->>Frontend: Lưu Token vào localStorage
        Frontend-->>User: Chuyển hướng vào trang Dashboard/Home
    end
```

## 3. Luồng Lấy/Cập nhật Profile & Upload Avatar (Profile Flow)
*Tối ưu:* Quá trình upload file được chuyển qua Backend để kiểm tra dung lượng và định dạng an toàn trước khi đẩy lên Supabase Storage (Sử dụng Service Role Key).

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Supabase as Supabase (Storage & DB)

    Note over User, Supabase: GET PROFILE
    Frontend->>Backend: GET /api/user/profile (Kèm JWT Header)
    Backend->>Backend: Verify JWT (Middleware)
    Backend->>Supabase: SELECT từ bảng profiles
    Supabase-->>Backend: Return Profile Data
    Backend-->>Frontend: 200 OK + Data
    Frontend-->>User: Hiển thị màn hình Profile

    Note over User, Supabase: UPDATE PROFILE & AVATAR
    User->>Frontend: Chọn ảnh Avatar mới & Sửa thông tin
    Frontend->>Backend: PUT /api/user/profile (FormData: image + JSON)
    Backend->>Backend: Verify JWT
    Backend->>Backend: Validate File (Dung lượng < 2MB, định dạng png/jpg)
    alt File Không hợp lệ
        Backend-->>Frontend: 400 Bad Request
    else File Hợp lệ
        Backend->>Supabase: Upload ảnh lên Storage (Bucket: avatars)
        Supabase-->>Backend: Return Public URL
        Backend->>Supabase: UPDATE profiles SET avatar_url, bio...
        Supabase-->>Backend: Success
        Backend-->>Frontend: 200 OK + New Profile Data
        Frontend-->>User: Hiển thị thông báo thành công & Cập nhật UI
    end
```

## 4. Luồng Đăng xuất & Bảo vệ Routes (Logout & Protected Routes)
*Tối ưu:* Kết hợp kiểm tra trạng thái Token ngay ở Frontend Router và Backend Middleware.

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend

    Note over User, Backend: LOGOUT FLOW
    User->>Frontend: Bấm nút Logout
    Frontend->>Frontend: Xóa JWT Token khỏi localStorage
    Frontend->>Frontend: Xóa state người dùng
    Frontend-->>User: Chuyển hướng về Trang Chủ / Trang Đăng Nhập

    Note over User, Backend: PROTECTED ROUTES FLOW
    User->>Frontend: Cố gắng truy cập /profile
    Frontend->>Frontend: Kiểm tra Token trong localStorage
    alt Không có Token
        Frontend-->>User: Chuyển hướng về /login
    else Có Token
        Frontend->>Backend: Gọi API với Token
        Backend->>Backend: Verify JWT (Middleware)
        alt Token hết hạn / Không hợp lệ
            Backend-->>Frontend: 401 Unauthorized
            Frontend->>Frontend: Xóa Token & Chuyển hướng /login
        else Token Hợp lệ
            Backend-->>Frontend: 200 OK
            Frontend-->>User: Hiển thị nội dung bảo mật
        end
    end
```
