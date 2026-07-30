# Kế hoạch dự án: educational-resource-sharing

Dự án thiết kế và xây dựng Website chia sẻ học liệu miễn phí EduShare.

## Trạng thái dự án (Project Status)
- [ ] Khảo sát ý kiến người dùng qua cổng Socratic Gate (Đang chờ phản hồi)
- [ ] Thiết lập môi trường dự án & Cấu hình Database PostgreSQL
- [ ] Xây dựng Module Xác thực (Đăng ký / Đăng nhập / Phân quyền)
- [ ] Thiết kế Design System (Màu sắc, Typography, Bộ nút bấm) theo phong cách Swiss Academic
- [ ] Xây dựng Giao diện Trang chủ & Bộ tìm kiếm học liệu nâng cao
- [ ] Xây dựng Giao diện Trang chi tiết tài liệu & Xem trước (Preview PDF)
- [ ] Xây dựng Dashboard cho Giáo viên (Đăng bài, Quản lý tài liệu)
- [ ] Xây dựng Dashboard cho Admin (Phê duyệt tài liệu, Quản lý thành viên)
- [ ] Tích hợp dịch vụ Cloud Storage để lưu trữ file
- [ ] Kiểm thử toàn diện (Bảo mật, Hiệu năng, Responsive, SEO)

## Thiết kế giao diện dự kiến (UI/UX Concept)
- **Chủ đạo**: Tone màu sáng, phối màu Mint Green (#0D9488) tạo cảm giác tri thức và phát triển, kết hợp màu nhấn Amber/Orange (#F59E0B) cho các nút hành động (Tải về, Đăng tài liệu).
- **Cấu trúc Menu**:
  - Trang chủ (Trực quan, hiển thị tài liệu nổi bật, tài liệu mới)
  - Khám phá (Bộ lọc theo Lớp học, Môn học, Định dạng file)
  - Chia sẻ tài liệu (Nút hành động nhanh cho giáo viên tải bài lên)
  - Bảng xếp hạng (Thành viên đóng góp tích cực nhất, Tài liệu tải nhiều nhất)
  - Dashboard Cá nhân / Quản trị
- **Không sử dụng**: Màu tím/violet, màu tối nền tối, Bento grid bừa bãi, gradient mesh.

## Đề xuất công nghệ
- **Mã nguồn**: Next.js 14+ (App Router), Tailwind CSS, Prisma ORM
- **Cơ sở dữ liệu**: PostgreSQL
- **Nơi lưu trữ File**: Cloudflare R2 hoặc Supabase Storage
