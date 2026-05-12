# Claude Code - Project Instructions

Chào mừng bạn đến với dự án! Đây là các hướng dẫn dành riêng cho Claude Code để làm việc hiệu quả với repo này.

## Quy trình làm việc (Workflow)

1. **Phát triển**: Luôn ưu tiên viết code sạch, có type-safe (TypeScript).
2. **Database**: Sử dụng các công cụ Supabase MCP để quản lý migrations và schema.
3. **Deploy**: Sử dụng Cloudflare MCP để deploy ứng dụng.

## Các lệnh MCP quan trọng

Dự án này sử dụng `storm-mcp`. Khi cần thao tác với hạ tầng, hãy sử dụng các công cụ tương ứng:

- **GitHub**: `mcp__storm-mcp---claude__create_pull_request`, v.v.
- **Bảo mật Repo**: Tuyệt đối KHÔNG push code của dự án mới vào repository `starter-kit`. Khi clone về, phải xóa thư mục `.git` cũ và dùng `git init` để tạo repo mới.

## Nguyên tắc lập trình (Coding Guidelines)

Mọi thay đổi code phải tuân thủ nghiêm ngặt **Karpathy Guidelines** (chi tiết tại `.claude/skills/rule.md`):
1. **Suy nghĩ trước khi viết**: Luôn nêu giả định và làm rõ những điểm mơ hồ.
2. **Ưu tiên sự đơn giản**: Viết lượng code tối thiểu cần thiết. Không thêm tính năng thừa.
3. **Thay đổi có tính phẫu thuật (Surgical)**: Chỉ sửa những gì cần thiết. Không làm xáo trộn code xung quanh.
4. **Thực thi theo mục tiêu**: Luôn xác định tiêu chí thành công rõ ràng cho mỗi bước.

## Lệnh ưu tiên (Priority Commands)

- **"tạo website"**: Đây là lệnh kích hoạt quy trình tự động hóa toàn phần (End-to-End). Khi nhận lệnh này, bạn phải:
    1. Chủ động thiết lập Supabase (Project & Migration).
    2. Cấu hình GitHub.
    3. Deploy lên Cloudflare.
    4. Cung cấp kết quả cuối cùng là URL website.
    *Chi tiết quy trình xem tại `.claude/skills/create-website.md`.*

## Cấu trúc chuẩn

- `supabase/migrations/`: Chứa các file SQL để khởi tạo database. Claude có thể tự động áp dụng chúng qua MCP.
- `workers/`: Chứa mã nguồn cho Cloudflare Workers.
- `src/`: Mã nguồn ứng dụng Next.js.
- Mọi thay đổi logic lớn cần được lập kế hoạch trước (Plan mode).
- Sử dụng các file trong thư mục `.claude/skills` để mở rộng khả năng của bạn.

## Ghi chú về bảo mật

- Không bao giờ commit file `.env`.
- Luôn kiểm tra quyền (RLS) khi tạo bảng mới trong Supabase.
