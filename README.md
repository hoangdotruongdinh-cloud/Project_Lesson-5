# Project Lesson 5

Ứng dụng quản lý thời trang / hồ sơ người dùng.

## Yêu cầu hệ thống
- Node.js (v18+)
- npm hoặc yarn

## Hướng dẫn cài đặt và chạy project

### 1. Cài đặt Backend
Di chuyển vào thư mục backend và cài đặt các thư viện:
```bash
cd backend
npm install
```

Tạo file biến môi trường từ file mẫu:
```bash
cp .env.example .env
```
(Sau đó bạn hãy mở file `.env` lên và điền các thông số Supabase của bạn vào).

Khởi động server backend (chế độ development):
```bash
npm run dev
```

### 2. Cài đặt Frontend
Mở một terminal mới, di chuyển vào thư mục frontend và cài đặt các thư viện:
```bash
cd frontend
npm install
```

Khởi động frontend development server:
```bash
npm run dev
```

- **Frontend** chạy tại: http://localhost:5173
- **Backend API** chạy tại: http://localhost:5000