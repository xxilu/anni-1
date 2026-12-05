# Một năm bên nhau

Website kỷ niệm một năm, dùng HTML/CSS/JavaScript thuần và có thể host trực tiếp bằng GitHub Pages.

## Chạy thử

Mở `index.html` trong trình duyệt. Không cần cài đặt hay build.

## Đưa lên GitHub Pages

1. Tạo repository GitHub và đưa các tệp trong thư mục này lên nhánh `main`.
2. Mở **Settings → Pages**.
3. Ở **Build and deployment**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/(root)`, rồi lưu.
4. Sau khi Pages hoàn tất deploy, mở URL được hiển thị ở phần Pages.

## Ảnh theo tháng

Đặt ảnh JPG vào `assets/y1/1` đến `assets/y1/12`. Album nạp danh sách từ `assets/y1/manifest.js`, nên hoạt động cả khi mở `index.html` trực tiếp. Sau khi thêm hoặc xóa ảnh, chạy lệnh sau từ thư mục gốc để cập nhật danh sách:

```powershell
python scripts/generate-manifest.py
```

Toàn bộ 92 ảnh trong album đã được chuyển sang JPG để hiển thị ổn định trên trình duyệt và GitHub Pages.

## Cá nhân hóa

- Sửa lời nhắn, ngày tháng và nội dung trong `index.html`.
- Chỉnh màu sắc và bố cục trong `style.css`.

Trang hiện dùng font Google Fonts; nếu muốn chạy hoàn toàn không phụ thuộc dịch vụ ngoài, xóa các khai báo Google Fonts trong `index.html` và `style.css` để dùng font dự phòng.
