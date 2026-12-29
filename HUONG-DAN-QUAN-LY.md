# HƯỚNG DẪN QUẢN LÝ CỔNG THÔNG TIN DI SẢN SỐ QUẢNG TRỊ

## 1. Thông tin hệ thống
- Repository hiện tại: `thachnguyenhoang-cmd/nha-hanh-le-thach-han`
- Hosting: GitHub Pages miễn phí
- Nhánh xuất bản: `main`
- Thư mục xuất bản: `/ (root)`

## 2. Cấu trúc
- `index.html`: Trang chủ.
- `danh-sach/index.html`: Danh mục và tìm kiếm địa danh.
- `dia-danh/<slug>/index.html`: Trang riêng của từng địa danh.
- `du-lieu/dia-danh.json`: Danh sách địa danh để hiển thị trên trang chủ/danh mục.
- `tai-nguyen/css/`: Giao diện dùng chung.
- `tai-nguyen/js/`: Chức năng dùng chung.
- `dia-danh/thach-han/noi-dung-goc-da-duyet.html`: Bản HTML gốc được lưu nguyên trạng.
- `thach-han/index.html`: Đường dẫn tương thích để QR cũ `/thach-han/` chuyển sang trang mới.

## 3. Quy trình thêm địa danh mới
Ví dụ thêm địa danh có slug `ten-dia-danh`:
1. Tạo thư mục `dia-danh/ten-dia-danh/`.
2. Tạo `index.html` trong thư mục đó, theo mẫu trang chi tiết hiện có.
3. Mở `du-lieu/dia-danh.json`, thêm một đối tượng:
   - `id`: mã duy nhất, ví dụ `ten-dia-danh`
   - `name`: tên chính thức
   - `category`: nhóm địa danh
   - `slug`: `dia-danh/ten-dia-danh/`
   - `summary`: giới thiệu ngắn đã được duyệt
   - `status`: `published`
   - `featured`: `true` hoặc `false`
   - `image`: đường dẫn ảnh tương đối (nếu có)
4. Lưu tất cả lên nhánh `main`.
5. Kiểm tra trang chủ, danh mục và trang chi tiết.
6. Tạo QR trỏ trực tiếp tới URL trang chi tiết.

## 4. Địa chỉ dự kiến
- Trang chủ: `https://thachnguyenhoang-cmd.github.io/nha-hanh-le-thach-han/`
- Danh mục: `https://thachnguyenhoang-cmd.github.io/nha-hanh-le-thach-han/danh-sach/`
- Trang Nhà Hành lễ mới: `https://thachnguyenhoang-cmd.github.io/nha-hanh-le-thach-han/dia-danh/thach-han/`
- Đường dẫn QR tương thích: `https://thachnguyenhoang-cmd.github.io/nha-hanh-le-thach-han/thach-han/`

## 5. Nguyên tắc nội dung
- Không tự suy diễn dữ kiện lịch sử, niên đại, xếp hạng di tích hoặc thông tin nhân vật.
- Chỉ xuất bản sau khi tư liệu được đối chiếu và người có thẩm quyền duyệt.
- Giữ bản gốc đã duyệt; mọi chỉnh sửa nội dung lịch sử cần được chấp thuận.
- Ảnh cần có quyền sử dụng phù hợp và ghi nguồn khi cần.

## 6. Lưu ý kỹ thuật
- GitHub Pages là hosting tĩnh; không có cơ sở dữ liệu hoặc trang quản trị nhập liệu.
- Trang chủ tải danh sách từ `du-lieu/dia-danh.json`.
- Không đổi tên các đường dẫn đã in QR.
- Sau khi tải tệp lên GitHub, đợi GitHub Pages triển khai xong rồi kiểm tra bằng cửa sổ ẩn danh/điện thoại.
