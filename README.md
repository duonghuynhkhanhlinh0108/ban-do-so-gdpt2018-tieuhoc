# Bản đồ số GDPT 2018: Cấp Tiểu học (Lớp 1–5)

[![Live Demo](https://img.shields.io/badge/Vercel-Live%20Dashboard-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://ban-do-so-gdpt2018-tieuhoc.vercel.app)
[![Chuẩn pháp quy](https://img.shields.io/badge/Ph%C3%A1p%20quy-20%20V%C4%83n%20b%E1%BA%A3n%20PDF%20B%E1%BB%99%20GD%26%C4%90T-0f766e?style=for-the-badge)](#nguồn-dữ-liệu-pháp-quy--kiến-trúc-chuẩn-hóa)
[![Độ kiểm chứng](https://img.shields.io/badge/Ki%E1%BB%83m%20ch%E1%BB%A9ng%20PDF-96%2C2%25%20(256%2F266%20d%C3%B2ng)-1d4ed8?style=for-the-badge)](#minh-bạch-ai--kiểm-chứng-thủ-công)

> **Sản phẩm số Đề tài 01** — Bảng điều khiển tương tác (Interactive Web Dashboard) hệ thống hóa cấu trúc thời lượng, mạch nội dung và truy vết văn bản pháp quy **Chương trình Giáo dục phổ thông 2018 cấp Tiểu học (Lớp 1 đến Lớp 5)**.

- **Truy cập trực tuyến:** [https://ban-do-so-gdpt2018-tieuhoc.vercel.app](https://ban-do-so-gdpt2018-tieuhoc.vercel.app)
- **Kho mã nguồn:** [https://github.com/duonghuynhkhanhlinh0108/ban-do-so-gdpt2018-tieuhoc](https://github.com/duonghuynhkhanhlinh0108/ban-do-so-gdpt2018-tieuhoc)

---

## Thông tin học phần & Tác giả

| Hạng mục | Thông tin chi tiết |
| :--- | :--- |
| **Trường / Đơn vị** | Trường Đại học Sư phạm – Đại học Đà Nẵng · Khoa Giáo dục Tiểu học – Mầm non |
| **Học phần** | Phát triển chương trình giáo dục ở trường Tiểu học |
| **Đề tài** | Đề 01 – Bản đồ số cấu trúc Chương trình Giáo dục phổ thông 2018 cấp Tiểu học |
| **Sinh viên thực hiện** | **Dương Huỳnh Khánh Linh** |
| **Mã sinh viên / Lớp** | `3220223024` · Lớp `23STC` |
| **Ngành đào tạo** | Sư phạm Tin học và Công nghệ Tiểu học |
| **Giảng viên hướng dẫn** | **ThS. Võ Thị Bích Thủy** |

---

## Nguồn dữ liệu pháp quy & Kiến trúc chuẩn hóa

### 1. Hệ thống 20 văn bản pháp quy chính thức
Toàn bộ số liệu trên Dashboard được trích xuất và đối chiếu trực tiếp từ **20 tệp PDF văn bản gốc** của Bộ Giáo dục và Đào tạo:
- **Thông tư 32/2018/TT-BGDĐT** (26/12/2018): Chương trình tổng thể và 14 Chương trình môn học / Hoạt động giáo dục cấp Tiểu học.
- **VBHN 10/VBHN-BGDĐT** (2022): Văn bản hợp nhất đối chiếu bảng kế hoạch giáo dục cấp Tiểu học (Trang 8–9).
- **Thông tư 34/2020/TT-BGDĐT** (15/09/2020): Chương trình 8 môn Tiếng dân tộc thiểu số (Chăm, Khmer, Jrai, Bahnar, Êđê, Mnông, Thái, Mông).
- **Thông tư 17/2025/TT-BGDĐT**: Phụ lục I sửa đổi, bổ sung phân vùng địa lí–lịch sử môn *Lịch sử và Địa lí* Lớp 4–5 (giữ nguyên tổng thời lượng 70 tiết/năm).

### 2. Kiến trúc tách bảng chống cộng đúp số tiết
Dữ liệu gốc được chuẩn hóa trong tệp [`assets/De01_DuLieuChuanHoa_GDPT2018_TieuHoc.xlsx`](./assets/De01_DuLieuChuanHoa_GDPT2018_TieuHoc.xlsx) gồm **5 Sheet** liên kết bằng hệ mã định danh thống nhất (`Ma_TaiLieu`, `Ma_Lop`, `Ma_Mon`, `Ma_Dong`, `Ma_Mach`):

1. `01_DanhMucNguon` (**20 dòng**): Danh mục 20 văn bản pháp quy PDF chính thức.
2. `02_ThoiLuong_MonHoc` (**50 dòng**): Bảng thời lượng chuẩn theo đơn vị `1 Môn × 1 Lớp` (ví dụ môn *Nghệ thuật* giữ 1 dòng 70 tiết/năm/lớp).
3. `03_Mach_Noi_Dung` (**216 dòng**): Bảng mạch nội dung chi tiết liên kết quan hệ `1–nhiều` với bảng thời lượng (tách chi tiết phân môn *Âm nhạc*, *Mĩ thuật* và tỷ lệ tiết từng mạch mà không gây cộng đúp tổng tiết năm học).
4. `04_NhatKy_Prompt` (**4 dòng**): Lưu vết toàn bộ câu lệnh AI trong quá trình trích xuất, chuẩn hóa và xây dựng sản phẩm.
5. `05_KiemChung_AI` (**10 dòng**): Nhật ký đối chiếu thủ công, phân loại và sửa lỗi đầu ra AI theo PDF gốc.

### 3. Phân bổ thời lượng chuẩn cấp Tiểu học (35 tuần thực học/năm)

| Khối lớp | Môn (BB / TC) | Tiết bắt buộc / năm | Trung bình / tuần | Tiết tự chọn / năm | Tỷ trọng Tiếng Việt + Toán (% BB) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Lớp 1** | 7 / 2 | 875 | 25,0 tiết | 140 | 525 tiết (60,0%) |
| **Lớp 2** | 7 / 2 | 875 | 25,0 tiết | 140 | 525 tiết (60,0%) |
| **Lớp 3** | 9 / 1 | 980 | 28,0 tiết | 70 | 420 tiết (42,9%) |
| **Lớp 4** | 10 / 1 | 1.050 | 30,0 tiết | 70 | 420 tiết (40,0%) |
| **Lớp 5** | 10 / 1 | 1.050 | 30,0 tiết | 70 | 420 tiết (40,0%) |
| **Tổng 5 năm** | **11 BB / 2 TC** | **4.830** | **27,6 tiết** | **490** | **2.310 tiết (47,8%)** |

---

## Tính năng nổi bật của Web Dashboard

### 1. Bảng điều khiển Tổng quan (`Tổng quan`)
- **Bộ lọc đa chiều thời gian thực:** Lọc kết hợp theo Khối lớp (`Tất cả`, `L1`–`L5`), Tính chất (`Bắt buộc` / `Tự chọn`), Nhóm môn học, Môn học cụ thể và ô tìm kiếm nhanh từ khóa mạch nội dung.
- **5 Thẻ KPI kèm công thức tường minh (`ⓘ`):** Tổng tiết/năm, Thời lượng trung bình/tuần (chia 35 tuần), Số môn học & HĐGD, Tỷ trọng Tiếng Việt & Toán, và Độ tin cậy kiểm chứng PDF gốc.
- **Nhận định sư phạm tự động:** Tự động tổng hợp phân tích sư phạm tương ứng với lát cắt dữ liệu đang lọc.
- **5 Góc nhìn khám phá tương tác:**
  - *Lộ trình 5 năm:* Bước nhảy thời lượng `875 → 980 → 1.050` tiết và thời điểm xuất hiện môn học mới qua từng lớp.
  - *Dòng chảy liên thông:* Sơ đồ trực quan hóa sự phân hóa từ *Tự nhiên và Xã hội* (L1–L3) sang *Khoa học* và *Lịch sử & Địa lí* (L4–L5), cũng như chuyển đổi *Ngoại ngữ 1* từ Tự chọn sang Bắt buộc từ Lớp 3.
  - *So sánh 2 lớp:* Đặt hai khối lớp bất kỳ cạnh nhau để đối chiếu chênh lệch số tiết từng môn.
  - *Thời khóa biểu mẫu:* Mô phỏng phân bổ tiết học 2 buổi/ngày trong tuần khớp chuẩn 25 / 28 / 30 tiết.
  - *Kế hoạch 35 tuần:* Gợi ý phân phối tiết học từng mạch nội dung theo Học kỳ I (18 tuần) và Học kỳ II (17 tuần).
- **4 Biểu đồ tương tác lọc chéo (Cross-filtering):**
  1. *Biểu đồ cột chồng:* Thời lượng theo Lớp & Nhóm môn.
  2. *Biểu đồ Donut:* Cơ cấu tỷ trọng thời lượng theo Môn học.
  3. *Ma trận nhiệt `12 Môn × 5 Lớp`:* Bấm vào bất kỳ ô nào để mở **Ngăn kéo chi tiết (Slide-over Drawer)** xem trọn bộ mạch nội dung, yêu cầu cốt lõi và số trang PDF gốc.
  4. *Biểu đồ cột ngang xếp hạng:* Chuyển đổi linh hoạt giữa *Số mạch nội dung* và *Tổng số tiết*.
- **Bảng truy vết nguồn:** Hỗ trợ xem theo *Dạng thẻ màu* trực quan hoặc *Dạng bảng* chi tiết, kèm nút xuất dữ liệu đang lọc ra tệp `.csv` (UTF-8 BOM).

### 2. Kho nguồn pháp quy (`Kho nguồn`)
- Tra cứu nhanh toàn bộ 20 văn bản pháp quy theo mã tài liệu, tên văn bản, số hiệu, năm ban hành và phạm vi áp dụng.

### 3. Minh bạch AI & Kiểm chứng thủ công (`Minh bạch AI`)
- Đạt tỷ lệ kiểm chứng **50/50 dòng thời lượng (100%)** và **206/216 dòng mạch nội dung (95,4%)** — tổng cộng **256/266 dòng (96,2%)**; 10 dòng *Tiếng dân tộc thiểu số* giữ nguyên trạng thái `Chưa mẫu` do đặc thù 8 thứ tiếng riêng biệt.
- Công khai nguyên trạng 8 ca hiệu đính lỗi bản nháp AI (bịa mạch *Hướng nghiệp* ở HĐTN Lớp 1, bịa *Giáo dục pháp luật* ở Đạo đức Lớp 1 & 5, gộp mạch Âm nhạc/Tin học, thiếu chủ điểm Tiếng Anh L1–2, tên vùng cũ LS&ĐL trước TT 17/2025...) và nhật ký 4 Prompt.

### 4. Trình xem Bảng tính chuẩn hóa (`Dữ liệu Excel`)
- Hiển thị nguyên bản **5 Sheet** của tệp `De01_DuLieuChuanHoa_GDPT2018_TieuHoc.xlsx` ngay trên trình duyệt đúng tọa độ dòng Excel.
- Hỗ trợ tìm kiếm nội bộ từng sheet, bật/tắt chế độ xem **Giá trị / Công thức Excel**, nhảy trực tiếp từ các tab khác đến dòng dữ liệu gốc, xuất CSV từng sheet hoặc tải trực tiếp tệp `.xlsx` gốc.

### 5. Tiện ích trải nghiệm người dùng
- **Trợ lý Hỏi nhanh GDPT 2018:** Hộp thoại tra cứu thông minh góc dưới phải màn hình, trả lời tức thì dựa 100% trên tập dữ liệu đã kiểm chứng (hoạt động offline, không suy đoán ngoài văn bản).
- **Thẻ Hồ sơ Tác giả 3D & Tham quan hướng dẫn 4 bước (Guided Tour):** Tích hợp hiệu ứng nghiêng/lật thẻ 3D hai mặt và spotlight hướng dẫn thao tác trực quan.
- **Chế độ Sáng / Tối (Light / Dark Mode) & Phím tắt bàn phím:**
  - `/`: Đặt con trỏ vào ô tìm kiếm nhanh mạch nội dung.
  - `0`: Xem tất cả các lớp · `1`–`5`: Lọc nhanh Lớp 1 đến Lớp 5.
  - `D`: Chuyển đổi giao diện Sáng / Tối.
  - `Esc`: Đóng ngăn kéo chi tiết, hộp thoại hoặc chú thích đang mở.

---

## Cấu trúc thư mục

```text
02_SanPhamSo/
├── index.html          # Giao diện chính của ứng dụng (4 Tab, Modals, Drawer, Q&A)
├── styles.css          # Hệ thống thiết kế CSS biến màu Sáng/Tối, bố cục đáp ứng (Responsive)
├── data.js             # Dữ liệu chuẩn hóa kết xuất đồng bộ 100% từ Workbook Excel 5 Sheet
├── app.js              # Logic lọc chéo, vẽ biểu đồ SVG, trình xem Excel, Tour & Trợ lý Q&A
├── vercel.json         # Cấu hình header bảo mật, bộ nhớ đệm font và tải tệp .xlsx trên Vercel
├── assets/
│   ├── De01_DuLieuChuanHoa_GDPT2018_TieuHoc.xlsx   # Tệp dữ liệu Excel 5 Sheet chuẩn hóa
│   ├── anh_ca_nhan.jpg                             # Ảnh thẻ hồ sơ sinh viên thực hiện
│   ├── logo-ued-emblem.png                         # Huy hiệu Trường ĐHSP – ĐHĐN
│   └── logo-ued-text.png                           # Logo chữ Trường ĐHSP – ĐHĐN
└── vendor/
    ├── gsap.min.js     # Thư viện chuyển động GSAP đóng gói nội bộ (chạy offline)
    └── fonts/          # Bộ phông chữ Be Vietnam Pro & JetBrains Mono tự lưu trữ (.woff2)
```

---

## Công nghệ sử dụng & Cách chạy cục bộ

- **Kiến trúc Không phụ thuộc mạng ngoài (Offline-first Static Web App):** Sử dụng thuần **HTML5**, **CSS3**, **Vanilla JavaScript (ES6+)** cùng biểu đồ **SVG** tùy biến, phông chữ `.woff2` và `GSAP` đóng gói nội bộ — đảm bảo chạy mượt mà ngay cả khi không có kết nối Internet.

### Chạy trực tiếp trên máy cá nhân
1. Sao chép kho mã nguồn về máy:
   ```bash
   git clone https://github.com/duonghuynhkhanhlinh0108/ban-do-so-gdpt2018-tieuhoc.git
   cd ban-do-so-gdpt2018-tieuhoc
   ```
2. **Cách 1 (Mở trực tiếp):** Nhấp đúp vào tệp `index.html` để mở ngay trên trình duyệt (Chrome, Edge, Firefox, Safari).
3. **Cách 2 (Chạy qua máy chủ tĩnh cục bộ):**
   ```bash
   python -m http.server 8000
   ```
   Sau đó mở trình duyệt tại địa chỉ `http://localhost:8000`.

---

## Bản quyền & Trích dẫn học thuật

Sản phẩm phục vụ mục đích học tập, nghiên cứu học phần *Phát triển chương trình giáo dục ở trường Tiểu học* tại **Khoa Giáo dục Tiểu học – Mầm non, Trường Đại học Sư phạm – Đại học Đà Nẵng** (12/2026). Toàn bộ văn bản pháp quy trích dẫn thuộc bản quyền công bố chính thức của **Bộ Giáo dục và Đào tạo**.
