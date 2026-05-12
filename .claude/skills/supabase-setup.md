# Skill: Setup Database with Supabase

Sử dụng skill này khi người dùng muốn khởi tạo database cho dự án mới.

## Quy trình

1. **Kiểm tra Project**: Sử dụng `mcp__storm-mcp---claude__list_projects` để xem có project nào sẵn có không.
2. **Khởi tạo Project (nếu cần)**: 
   - Hỏi ý kiến người dùng về tên và region.
   - Sử dụng `mcp__storm-mcp---claude__get_cost` trước khi tạo.
   - Sử dụng `mcp__storm-mcp---claude__create_project`.
3. **Thiết lập Schema**:
   - Đọc các file SQL trong dự án (nếu có).
   - Sử dụng `mcp__storm-mcp---claude__apply_migration` để tạo bảng và RLS.
4. **Xác nhận**: Kiểm tra danh sách bảng bằng `mcp__storm-mcp---claude__list_tables`.
