# EduShare - Nền tảng chia sẻ học liệu giáo dục miễn phí

EduShare là website chia sẻ tài liệu học tập, giáo án, bài giảng Slide PowerPoint và đề thi thử miễn phí dành cho Giáo viên và Học sinh Việt Nam. Dự án được thiết kế với giao diện chuyên nghiệp, hiện đại, tối ưu hóa tốc độ tải trang và chuẩn SEO.

## 🚀 Công nghệ sử dụng
- **Frontend & API Routes**: Next.js 14+ (React 18, App Router)
- **Styling**: Tailwind CSS (Thiết lập Palette màu Mint/Teal dịu mắt, tránh màu tím)
- **Database**: PostgreSQL (Lưu trữ quan hệ phân quyền)
- **ORM**: Prisma (Quản lý Schema và Migration an toàn)
- **Ngôn ngữ**: TypeScript

## ⚙️ Hướng dẫn cài đặt và chạy thử

### 1. Yêu cầu hệ thống
- Đã cài đặt **Node.js** phiên bản LTS (v18 trở lên).
- Đã cài đặt **PostgreSQL** và tạo một database mới tên là `edushare`.

### 2. Các bước thiết lập
1. Clone hoặc tải mã nguồn dự án về máy.
2. Cấu hình tệp `.env` ở thư mục gốc:
   Thay đổi chuỗi kết nối `DATABASE_URL` khớp với tài khoản PostgreSQL của bạn:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/edushare?schema=public"
   ```
3. Cài đặt các thư viện phụ thuộc:
   ```bash
   npm install
   ```
4. Đẩy cấu trúc bảng CSDL (Schema) lên PostgreSQL thông qua Prisma:
   ```bash
   npx prisma db push
   ```
5. Khởi động server phát triển:
   ```bash
   npm run dev
   ```
6. Mở trình duyệt và truy cập: [http://localhost:3000](http://localhost:3000).

## 🔑 Tài khoản đăng nhập chạy thử nhanh
Để kiểm thử các tính năng phân quyền trên giao diện, bạn có thể sử dụng tính năng **"Đăng nhập thử"** tích hợp sẵn trên Header hoặc nhập trực tiếp tài khoản sau tại trang Đăng nhập:

- **Tài khoản Học sinh/User**: `student@edushare.com` / mật khẩu: `student123`
- **Tài khoản Giáo viên/Teacher**: `teacher@edushare.com` / mật khẩu: `teacher123` (Cho phép truy cập Dashboard cá nhân và Đăng học liệu mới)
- **Tài khoản Quản trị viên/Admin**: `admin@edushare.com` / mật khẩu: `admin123` (Cho phép truy cập trang quản trị Admin duyệt/từ chối tài liệu)

## 📂 Tổ chức mã nguồn (Feature-Based Architecture)
Dự án tuân thủ nghiêm ngặt nguyên tắc Clean Code và kiến trúc chảy một chiều theo tính năng:
- `src/app`: Định nghĩa Routing Next.js cho các trang và API endpoints.
- `src/features`: Chứa các module nghiệp vụ tự đóng gói độc lập (`auth/`, `documents/`, `admin/`, `comments/`).
- `src/components/layout`: Chứa Header, Footer điều hướng toàn cục.
- `prisma/schema.prisma`: Tệp định nghĩa CSDL PostgreSQL.
