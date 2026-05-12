# Skill: Deploy to Cloudflare

Sử dụng skill này để tự động hóa việc deploy website hoặc worker lên Cloudflare.

## Quy trình

1. **Build dự án**: Chạy lệnh build tương ứng (ví dụ: `npm run build`).
2. **Kiểm tra cấu hình**: Đảm bảo có file `wrangler.toml` hoặc cấu hình Pages phù hợp.
3. **Deploy**:
   - Sử dụng các tool trong namespace `mcp__storm-mcp---claude__workers_*` để thực hiện deploy.
4. **Thông báo**: Cung cấp URL sau khi deploy thành công cho người dùng.
