# Traditionalist — Private Tennis Club

Landing page cho câu lạc bộ quần vợt tư nhân **Traditionalist**, được dựng lại bằng **React + Vite + Tailwind CSS v4** dựa trên thiết kế [Private Tennis Club Website Design](https://dribbble.com/shots/27979912-Private-Tennis-Club-Website-Design) trên Dribbble (concept của Conceptzilla).

> Đây là bản dựng lại giao diện cho mục đích học tập/demonstration, không phải website chính thức của Conceptzilla hay bất kỳ câu lạc bộ nào.

## Tính năng

- **Header** với nav trái, logo giữa, `SIGN-IN` phải; hamburger menu trên mobile (đóng bằng `Escape` hoặc khi chọn link).
- **Announcement bar** thông báo giải đấu tiếp theo, có nút `REGISTER` và nút đóng.
- **Hero** tiêu đề serif lớn, đoạn intro, CTA `ENQUIRE ABOUT MEMBERSHIP` và ảnh sân tennis toàn chiều rộng.
- **Play section** (`#play`) với 4 tab chuyển nội dung: *Find a partner*, *Club play*, *Tournaments*, *Club life* — đổi tiêu đề, đoạn mô tả, CTA, caption và bộ ảnh collage; hỗ trợ bàn phím (`←`, `→`, `Home`, `End`).
- **Quote carousel** (`#about`) trên nền cát: 10 trích dẫn có highlight màu gạch, nút trước/sau, bộ đếm `n/10`, `aria-live`.
- **Day section** (`#day`): tiêu đề + 2 cột đoạn văn + link `DISCOVER THE CLUBS` + ghi chú equipment, ảnh lớn bên phải.
- **The Clubs** (`#clubs`): danh sách 7 địa điểm (San Francisco, Lake Como, Montecito, Palm Beach, Oxfordshire, Provence, Melbourne) với số thứ tự, mô tả sân và nhãn khu vực.
- **Membership** (`#membership`): khối nền tối, CTA `ENQUIRE ABOUT MEMBERSHIP`, email/điện thoại dạng `mailto:`/`tel:`, ghi chú cho member hiện tại.
- **Footer** (`#contact`): logo, các cột Explore / Visit / Contact, bản quyền và nút *Back to top*.
- **Hiệu ứng**: reveal theo cuộn (`IntersectionObserver` + `MutationObserver`), animation khi đổi tab/quote, hover ảnh collage; tôn trọng `prefers-reduced-motion`.
- **Responsive** từ 320px đến màn hình rộng; đã kiểm tra không tràn ngang ở 11 kích thước từ 320 đến 1920px.

## Công nghệ

| Thành phần | Phiên bản / ghi chú |
| --- | --- |
| React | 19 (`react`, `react-dom`) |
| Vite | 8 (`@vitejs/plugin-react`) |
| Tailwind CSS | 4 (`@tailwindcss/vite`, cấu hình theme trong `src/index.css`) |
| Font | [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) + [Inter](https://fonts.google.com/specimen/Inter) qua Google Fonts |
| Icon | SVG inline tự vẽ trong `src/App.jsx` |

## Chạy local

Yêu cầu Node.js 20+ (đã test với Node 26) và npm.

```bash
npm install
npm run dev      # mở http://127.0.0.1:5173/
npm run build    # tạo bản build trong dist/
npm run preview  # xem thử bản build
```

> Trên Windows nếu PowerShell chặn `npm.ps1`, chạy qua `cmd /c "npm.cmd run dev"`.

## Cấu trúc thư mục

```
.
├── index.html              # meta, favicon, preload ảnh hero, link font
├── package.json
├── vite.config.js          # React + @tailwindcss/vite
├── public/
│   ├── favicon.svg
│   └── images/             # 8 ảnh Pexels (xem bên dưới)
└── src/
    ├── main.jsx            # entry point
    ├── index.css           # @theme tokens, base styles, animation, reveal
    └── App.jsx             # toàn bộ component, nội dung và logic
```

Các khối chính trong `src/App.jsx`: `Header`, `AnnouncementBar`, `Hero`, `PlaySection`, `QuoteSection`, `QuoteText`, `DaySection`, `ClubsSection`, `MembershipSection`, `Footer`, cùng hook `useReveal`.

## Ghi chú thiết kế

- **Bảng màu** khai báo trong `@theme` của `src/index.css`:
  - `ink #251919` (chữ/nền tối), `paper #fdfcfb`, `mist #f9f9f9`, `sand #ede8df`
  - phụ trợ: `announce #f7efe8`, `register #efe0d3`, `rust #8b3e21`, `muted #6f6863`, `line #d8d1c7`, `cream #e4c9a4`, `olive #555541`
- **Typography**: Instrument Serif cho tiêu đề, logo, tab và quote (chữ nghiêng, tự do); Inter cho body, nav, nhãn và nút.
- **Kích thước**: nhiều giá trị dùng `clamp(..., vw, ...)` để giữ tỉ lệ gần với ảnh tham chiếu 3200×2400 ở cả 1281px và 1440px; một số kích thước cố định theo breakpoint `lg` (1024px) / `sm` (640px).
- **Nút CTA dùng chung** `ctaClass`: nền xám nhạt, chữ in hoa nhỏ, căn giữa; biến thể hero và play dùng cùng công thức.

## Ảnh & nội dung

- Ảnh trong `public/images/` là **ảnh stock miễn phí từ Pexels** dùng thay thế cho ảnh gốc trong thiết kế tham chiếu (`hero-club.jpg`, `partner-1.jpg` … `partner-5.jpg`, `sophie-laurent.jpg`, `day-well-played.jpg`).
- Nội dung chữ (tên câu lạc bộ, địa điểm, trích dẫn nhân vật, email, số điện thoại) được viết lại cho mục đích demonstration; số điện thoại dùng dải `555-01xx` giả lập.
- Font Instrument Serif/Inter là font thay thế, không phải font gốc trong bản thiết kế Dribbble.

## Đã kiểm tra

- `npm run build` chạy thành công.
- Tương tác: đổi 4 tab bằng chuột và phím mũi tên, prev/next quote + bộ đếm, đóng announcement bar, menu mobile (mở/đóng bằng `Escape`, điều hướng), tất cả ảnh tải thành công, không lỗi console.
- Đã chụp ảnh giao diện thật bằng Playwright (Edge headless) ở desktop 1440px và mobile 390px; kiểm tra `scrollWidth == clientWidth` ở 320 / 390 / 768 / 1023 / 1024 / 1100 / 1200 / 1279 / 1280 / 1440 / 1920px.

## Hạn chế đã biết

- Chưa test trên thiết bị di động thật hay Safari/Firefox (chỉ Chromium/Edge).
- Chưa có backend: form/CTA chỉ là link `mailto:`, `tel:` hoặc anchor nội bộ; menu `SIGN-IN` chưa có trang đăng nhập.
- Vị trí, kích thước được đo/ước lượng từ ảnh tham chiếu nên có thể lệch vài pixel so với bản gốc.
- Không có trang license riêng cho ảnh Pexels; khi tái sử dụng ảnh nên kiểm tra lại điều khoản của Pexels.
