# TeenUp - Hệ thống quản lý học sinh

Ứng dụng web quản lý Học sinh - Phụ huynh, Lớp học và Gói học (Subscription).

## Tech Stack

- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Frontend**: React 18, Vite, React Router
- **Database**: MongoDB 7
- **DevOps**: Docker, Docker Compose

## Quick Start với Docker

### Yêu cầu
- Docker & Docker Compose

### Chạy ứng dụng

```bash
docker-compose up --build
```

Sau khi chạy:
- **App**: http://localhost:3000
- **API**: http://localhost:3000/api
- **MongoDB**: localhost:27017

### Seed dữ liệu mẫu

```bash
docker-compose exec app npm run seed
```

### Dừng ứng dụng

```bash
docker-compose down

# Xóa cả database
docker-compose down -v
```

## Chạy không dùng Docker (Development)

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Yêu cầu MongoDB chạy ở `localhost:27017`

## Database Schema

### Parents
| Field | Type | Description |
|-------|------|-------------|
| _id | ObjectId | Primary key |
| name | String | Họ tên |
| phone | String | SĐT |
| email | String | Email (unique) |

### Students
| Field | Type | Description |
|-------|------|-------------|
| _id | ObjectId | Primary key |
| name | String | Họ tên |
| dob | Date | Ngày sinh |
| gender | Enum | male/female |
| current_grade | Number | Lớp (1-12) |
| parent_id | ObjectId | FK -> Parents |

### Classes
| Field | Type | Description |
|-------|------|-------------|
| _id | ObjectId | Primary key |
| name | String | Tên lớp |
| subject | String | Môn |
| day_of_week | Enum | monday-sunday |
| time_slot | String | Khung giờ |
| teacher_name | String | Giáo viên |
| max_students | Number | Sĩ số tối đa |

### ClassRegistrations
| Field | Type | Description |
|-------|------|-------------|
| _id | ObjectId | Primary key |
| class_id | ObjectId | FK -> Classes |
| student_id | ObjectId | FK -> Students |

### Subscriptions
| Field | Type | Description |
|-------|------|-------------|
| _id | ObjectId | Primary key |
| student_id | ObjectId | FK -> Students |
| package_name | String | Tên gói |
| start_date | Date | Ngày bắt đầu |
| end_date | Date | Ngày kết thúc |
| total_sessions | Number | Tổng buổi |
| used_sessions | Number | Đã dùng |

## API Endpoints

Base URL: `http://localhost:3000/api`

### Parents

```
POST   /parents      Tạo phụ huynh
GET    /parents      Lấy tất cả
GET    /parents/:id  Lấy theo ID
```

### Students

```
POST   /students      Tạo học sinh
GET    /students      Lấy tất cả
GET    /students/:id  Lấy theo ID
```

### Classes

```
POST   /classes                    Tạo lớp
GET    /classes                    Lấy tất cả
GET    /classes?day=monday         Lọc theo ngày
POST   /classes/:id/register       Đăng ký học sinh
GET    /classes/:id/students       Xem học sinh trong lớp
```

### Subscriptions

```
POST   /subscriptions          Tạo gói học
GET    /subscriptions          Lấy tất cả
GET    /subscriptions/:id      Lấy theo ID
PATCH  /subscriptions/:id/use  Sử dụng 1 buổi
```

## Dữ liệu mẫu (Seed)

**Parents:** Nguyễn Văn An, Trần Thị Bình

**Students:** Nguyễn Minh Anh, Nguyễn Đức Bảo, Trần Hoàng Cường

**Classes:**
| Lớp | Ngày | Giờ |
|-----|------|-----|
| Toán Nâng Cao | T2 | 08:00-10:00 |
| Tiếng Anh Cơ Bản | T2 | 08:00-10:00 |
| Tiếng Anh Giao Tiếp | T3 | 14:00-16:00 |
| Khoa Học | T3 | 15:00-17:00 |
| Lập Trình Scratch | T5 | 15:00-17:00 |
| Vẽ Sáng Tạo | T6 | 10:00-12:00 |
| Toán Cơ Bản | T7 | 08:00-10:00 |

*Lưu ý: 2 cặp lớp trùng/chồng giờ để test tính năng kiểm tra lịch*

## Cấu trúc Project

```
teenup/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Business logic
│   │   ├── models/         # Mongoose models
│   │   ├── routes/         # Express routes
│   │   ├── index.js        # Entry point
│   │   └── seed.js         # Seed data
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/            # API client
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── docker-compose.yml
├── postman_collection.json
└── README.md
```

## Test API với Postman

Import `postman_collection.json` vào Postman hoặc chạy với Newman:

```bash
docker run --rm --network test_lms-network \
  -v "${PWD}:/etc/newman" postman/newman \
  run postman_collection.json \
  --env-var "baseUrl=http://app:5000/api"
```
