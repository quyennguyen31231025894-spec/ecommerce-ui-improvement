# ASP-CORE – Website bán phim bằng ASP.NET Core MVC

Bài tập cá nhân môn Phát triển ứng dụng Thương mại điện tử.

- **Họ và tên:** Nguyễn Ngọc Thuý Quyên
- **MSSV:** 31231025894
- **Lớp học phần:** 26C1INF50902702
- **Website đã triển khai:** http://uehptudw31231025894.somee.com

## 1. Mục tiêu

Xây dựng một website bán phim trực tuyến đơn giản bằng ASP.NET Core MVC. Website cho phép quản lý phim và thể loại, upload ảnh poster, thêm phim vào giỏ hàng, đặt hàng (Checkout) và gửi email xác nhận đơn hàng. Dữ liệu được lưu trong cơ sở dữ liệu SQL Server trên hosting Somee.com.

## 2. Công nghệ sử dụng

| Thành phần | Công nghệ |
|---|---|
| Framework | ASP.NET Core MVC (.NET 10) |
| Truy cập dữ liệu | Entity Framework Core 10, Migrations |
| Cơ sở dữ liệu | SQL Server (MS SQL 2025 Express trên Somee.com) |
| Đăng nhập / đăng ký | ASP.NET Core Identity |
| Giao diện | Razor View, Bootstrap 5 |
| Giỏ hàng | Session + Newtonsoft.Json |
| Gửi email | SMTP Gmail (App Password) |
| Công cụ | Visual Studio Code (C# Dev Kit, SQL Server mssql) trên macOS |
| Hosting | Somee.com (gói Free) |

## 3. Chức năng

- **Quản lý thể loại (Genres):** thêm, xem, sửa, xoá thể loại phim.
- **Quản lý phim (Movies):** thêm, xem, sửa, xoá phim; kiểm tra dữ liệu nhập (tiêu đề, giá ≥ 5.000, xếp hạng 1–5, ngày phát hành phải lớn hơn ngày hiện tại, thể loại phải tồn tại).
- **Upload hình ảnh:** lưu ảnh poster vào `wwwroot/images`, lưu đường dẫn trong CSDL; không chọn ảnh thì dùng ảnh mặc định `no-image.jpg`; khi sửa phim mà không chọn ảnh mới thì giữ ảnh cũ.
- **Trang sản phẩm:** hiển thị danh sách phim dạng lưới kèm hình ảnh và nút **Mua**.
- **Giỏ hàng:** thêm phim vào giỏ, tự tăng số lượng khi mua lại, xoá phim khỏi giỏ, tính thành tiền và tổng tiền; giỏ hàng hiển thị trên thanh menu.
- **Checkout:** nhập và kiểm tra thông tin giao hàng (tên, email, địa chỉ, số điện thoại), lưu hoá đơn, chi tiết hoá đơn và thông tin giao hàng vào CSDL, gửi email xác nhận đơn hàng.
- **Tài khoản:** đăng ký, đăng nhập bằng ASP.NET Core Identity.
- **Giao diện "Quyên Movie Shop":** phong cách điện ảnh nền tối, màn mở đầu kéo rèm, banner phim nổi bật có ảnh nền, lọc phim theo thể loại, hiệu ứng khi cuộn và rê chuột, hiển thị tốt trên máy tính và điện thoại.
- **Trang Quản lý phim** (`/Movies/Manage`): bảng danh sách phim kèm các nút Chi tiết, Sửa, Xoá.
- **Trang Giới thiệu:** thông tin sinh viên, chức năng và công nghệ sử dụng.

## 4. Cấu trúc thư mục

```
ASP-CORE/
├── README.md
├── SourceCode/
│   └── 31231025894_NguyenNgocThuyQuyen/
│       ├── Controllers/        MoviesController, GenresController, HomeController
│       ├── Data/               ApplicationDbContext
│       ├── Extension/          SessionExtensions, EmailServiceNew
│       ├── Migrations/         Các migration của Entity Framework Core
│       ├── Models/             Movie, Genre, HoaDon, ChiTietHoaDon, ShippingDetail
│       ├── Validation/         CheckDateGreaterThanTodayAttribute, GenreAttribute
│       ├── Views/              Movies, Genres, Shared...
│       ├── wwwroot/            CSS (site.css), JS (site.js), thư viện, images
│       ├── Program.cs
│       ├── appsettings.example.json
│       └── 31231025894_NguyenNgocThuyQuyen.csproj
└── Report/
    ├── BaiTap_CaNhan_ASP_CORE_LMS.docx
    └── images/                 Ảnh minh chứng
```

## 5. Cấu hình cơ sở dữ liệu và email

File `appsettings.json` chứa mật khẩu nên **không được đưa lên GitHub**. Repository chỉ có file mẫu `appsettings.example.json`.

1. Copy `appsettings.example.json` thành `appsettings.json` (cùng thư mục).
2. Điền thông tin vào `appsettings.json`:
   - `ConnectionStrings:DefaultConnection`: chuỗi kết nối SQL Server, nhớ có `TrustServerCertificate=True` ở cuối.
   - `Email:Address`: địa chỉ Gmail dùng để gửi thư.
   - `Email:AppPassword`: mật khẩu ứng dụng 16 ký tự của Gmail (cần bật Xác minh 2 bước).

## 6. Cách chạy ứng dụng

Yêu cầu: đã cài .NET 10 SDK.

Mở terminal trong thư mục `SourceCode/31231025894_NguyenNgocThuyQuyen` và chạy:

```bash
# Khôi phục package
dotnet restore

# Cài công cụ Entity Framework Core (nếu chưa có)
dotnet tool install --global dotnet-ef --version "10.0.*"

# Tạo các bảng trong cơ sở dữ liệu
dotnet ef database update

# Chạy website
dotnet run --launch-profile https
```

Mở trình duyệt theo địa chỉ ở dòng `Now listening on: https://localhost:xxxx` trong terminal.

## 7. Triển khai lên Somee

```bash
dotnet publish -c Release -o ./publish -p:SatelliteResourceLanguages=en
```

Sau đó nén các file bên trong thư mục `publish` thành `publish.zip` và dùng chức năng **Upload archive** trong File manager của Somee để upload và giải nén.

## 8. Ghi chú
- Ảnh poster và ảnh banner của phim là ảnh có bản quyền nên không đưa lên repository; khi chạy ứng dụng, ảnh poster được upload qua form Thêm/Sửa phim. Ảnh banner (không bắt buộc) đặt tại `wwwroot/images/banners/{ID phim}.jpg`.

- Package `Microsoft.VisualStudio.Web.CodeGeneration.Design` đã được gỡ sau khi tạo xong các trang quản lý để giảm dung lượng bản publish. Nếu cần chạy lại lệnh scaffold thì cài lại package này.
- Thư mục `bin`, `obj`, `publish` và file `appsettings.json` không được đưa lên repository.
