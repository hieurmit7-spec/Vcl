# Claude Code Web Starter Kit

Bộ công cụ khởi đầu (Starter Kit) tối ưu hóa cho việc phát triển website sử dụng **Claude Code CLI** và **storm-mcp**.

## Tính năng

- 🤖 **Tối ưu cho Claude Code**: Bao gồm các chỉ dẫn và skill tùy chỉnh để Claude hiểu rõ codebase.
- ⚡ **Tự động hóa hoàn toàn**: Kết nối trực tiếp với GitHub, Supabase và Cloudflare qua MCP.
- 🚀 **Quy trình Deploy nhanh**: Từ code đến production chỉ với vài câu lệnh thông qua Claude.

## Yêu cầu

1. Đã cài đặt [Claude Code CLI](https://claude.ai/code).
2. Đã cấu hình [storm-mcp](https://github.com/storm-mcp) để kết nối với các dịch vụ bên thứ 3.

## Cấu trúc thư mục

- `.claude/`: Chứa các cấu hình và skills dành riêng cho Claude Code.
- `src/`: Mã nguồn của ứng dụng (Khuyến khích sử dụng Next.js hoặc React).
- `.env.example`: Mẫu file biến môi trường.

## Cách sử dụng

1. Clone repo này.
2. Mở terminal tại thư mục gốc.
3. Chạy `claude` để bắt đầu làm việc.
4. Yêu cầu Claude: "Hãy khởi tạo dự án Supabase mới" hoặc "Deploy website này lên Cloudflare".

## Tích hợp MCP

Starter kit này tận dụng các công cụ từ `storm-mcp`:
- **GitHub**: Quản lý PR, Issue, và Repository.
- **Supabase**: Quản lý Database, Auth, và Edge Functions.
- **Cloudflare**: Deploy Workers và Pages.
