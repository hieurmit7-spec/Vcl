# Skill: Tạo Website (One-Click Setup)

Sử dụng skill này khi người dùng yêu cầu "tạo website", "khởi tạo dự án", hoặc "start project".

## Mục tiêu
Tự động hóa hoàn toàn từ thiết lập hạ tầng đến khi có URL production.

## Quy trình thực hiện

1. **Phân tích dự án**:
   - Xác định các thành phần cần thiết (Frontend Next.js, Database Supabase, Cloudflare Workers/Pages).
   
2. **Thiết lập Supabase (Dưới nền)**:
   - Sử dụng `mcp__storm-mcp---claude__create_project`.
   - Đọc `supabase/migrations/*.sql` và chạy `apply_migration`.
   - Lấy `SUPABASE_URL` và `ANON_KEY` để tự động điền vào `.env`.

3. **Thiết lập GitHub (QUAN TRỌNG)**:
   - **Xóa dấu vết starter-kit**: Phải xóa thư mục `.git` cũ bằng lệnh `rm -rf .git`.
   - **Khởi tạo repo mới**: Chạy `git init` và `git add .`.
   - **Tạo repo trên GitHub**: Sử dụng `mcp__storm-mcp---claude__create_repository`.
   - **Kết nối và Push**: Thêm remote origin mới trỏ về repo vừa tạo và push code lên đó.

4. **Triển khai Cloudflare**:
   - Build dự án: `npm run build`.
   - Deploy: `npm run deploy:worker` hoặc dùng các tool `workers_deploy`.

5. **Hoàn tất**:
   - Báo cáo cho người dùng URL của website và trạng thái database.
   - Nhắc người dùng kiểm tra các biến môi trường nếu cần.

## Lưu ý cho Claude
- Luôn thực hiện một cách chủ động (Proactive).
- Nếu thiếu thông tin (ví dụ: tên dự án), hãy tự đề xuất một tên hay rồi hỏi xác nhận nhanh.
