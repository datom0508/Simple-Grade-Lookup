# Simple Grade Lookup

Đây là một ứng dụng web đơn giản cho phép người dùng tra cứu điểm thi, xem phổ điểm các môn thi và danh sách các thí sinh có điểm cao nhất. 

Dự án được chia làm 2 phần:
- **Frontend**: Được xây dựng bằng **React (Vite)**, sử dụng TypeScript và Recharts để vẽ biểu đồ phổ điểm.
- **Backend**: Được xây dựng bằng **NestJS**, kết hợp với **Prisma ORM** và **PostgreSQL** để quản lý và truy vấn dữ liệu.

## Các tính năng chính
1. **Tra cứu điểm thi**: Tìm kiếm điểm thi chi tiết của một thí sinh thông qua Số báo danh (SBD).
2. **Xem top 10 khối A**: Danh sách 10 thí sinh có tổng điểm Toán, Vật lý, Hóa học cao nhất.
3. **Phổ điểm môn thi**: Biểu đồ trực quan thống kê số lượng thí sinh đạt điểm theo từng phân khúc (<4, 4-6, 6-8, >8) của các môn học.

---

## Hướng dẫn cài đặt và chạy Local

### 1. Thiết lập Backend
Mở một terminal mới và đi vào thư mục `backend`:
```bash
cd backend
```

**Bước 1.1**: Cài đặt các thư viện cần thiết.
```bash
npm install
```

**Bước 1.2**: Cấu hình biến môi trường.
Tạo một file `.env` nằm trong thư mục `backend/` và cấu hình chuỗi kết nối tới cơ sở dữ liệu PostgreSQL của bạn:
```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/YOUR_DB_NAME?schema=public"
```

**Bước 1.3**: Khởi tạo Database và Seed dữ liệu.
Chạy lệnh sau để tạo bảng trong database và tự động tạo Prisma Client:
```bash
npx prisma db push
```

*(Nếu dự án có file seed dữ liệu mẫu, bạn có thể chạy: `npx prisma db seed`)*

**Bước 1.4**: Khởi động Backend server.
```bash
npm run start:dev
```
*Server Backend sẽ chạy tại: `http://localhost:3000`*

---

### 2. Thiết lập Frontend
Mở một terminal mới (giữ terminal Backend đang chạy) và đi vào thư mục `frontend`:
```bash
cd frontend
```

**Bước 2.1**: Cài đặt các thư viện cần thiết.
```bash
npm install
```

**Bước 2.2**: Cấu hình biến môi trường.
Tạo một file `.env` nằm trong thư mục `frontend/` và thiết lập URL trỏ tới Backend đang chạy ở bước trên:
```env
VITE_API_URL=http://localhost:3000
```

**Bước 2.3**: Khởi động Frontend server.
```bash
npm run dev
```
*Giao diện Frontend sẽ chạy tại: `http://localhost:5173`*