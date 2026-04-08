# 🧠 Backend System Skeleton (Node.js + Python)

## 🎯 Mục tiêu
Xây dựng backend cho hệ thống báo cáo KH&CN theo mô hình PDB (President’s Daily Brief), bao gồm:
- Thu thập dữ liệu (OSINT)
- Xử lý dữ liệu (NLP)
- AI (RAG + Agent)
- Sinh báo cáo

---

# 🏗️ 1. Kiến trúc tổng thể

```
NestJS API (Node.js)
        │
        ├── AI Service (Python - FastAPI)
        ├── Queue System (BullMQ + Redis)
        └── Database Layer
```

---

# ⚙️ 2. Các thành phần cần xây dựng

## 🟢 2.1 Backend chính (Node.js - NestJS)

### Nhiệm vụ:
- Expose API
- Orchestrate flow
- Gọi AI service
- Quản lý job

### Module cần có:
- Auth Module (JWT)
- Report Module
- AI Module (call Python)
- Queue Module (BullMQ)

---

## 🟣 2.2 AI Service (Python - FastAPI)

### Nhiệm vụ:
- Xử lý AI
- Sinh báo cáo
- NLP

### Thành phần:

#### 🔎 RAG Engine
- Retrieve dữ liệu từ Vector DB
- Kết hợp context + prompt

#### 🤖 Multi-Agent
- Tech-Scouting Agent
- Policy-Analysis Agent
- Risk-Assessment Agent

#### 🧹 NLP Processing
- Dịch đa ngôn ngữ
- Extract keyword
- Phân loại tín hiệu

---

## 🟡 2.3 Data Collection (Crawler)

### Nhiệm vụ:
- Crawl dữ liệu từ:
  - News
  - Social
  - API

### Công nghệ:
- Python (requests, BeautifulSoup, playwright)

### Flow:
```
Scheduler → Crawl → Clean → Save DB
```

---

## 🔵 2.4 Queue System

### Công nghệ:
- BullMQ + Redis

### Dùng cho:
- Crawl data
- Generate report
- Async AI job

---

## 🗄️ 2.5 Database Layer

### PostgreSQL
- User
- Report metadata

### Vector DB
- FAISS / Pinecone

### Storage
- S3 / MinIO
- Lưu raw data

---

# 🔄 3. Flow hệ thống

## 📡 Data Flow
```
Crawler
   ↓
Raw Data
   ↓
NLP Processing (Python)
   ↓
Clean Data
   ↓
Vector DB
```

---

## 🧠 AI Flow
```
Request
   ↓
NestJS API
   ↓
Python AI Service
   ↓
RAG + Agent
   ↓
Response
```

---

## 🧾 Report Flow
```
Cron Job
   ↓
Collect Signals
   ↓
AI Generate
   ↓
BLUF
Facts
Analysis
Recommendation
   ↓
Save DB
```

---

# 📁 4. Cấu trúc thư mục

```
project/
│
├── backend-node/
│   ├── src/
│   │   ├── auth/
│   │   ├── report/
│   │   ├── ai/
│   │   ├── queue/
│   │   └── main.ts
│
├── ai-service/
│   ├── app/
│   │   ├── main.py
│   │   ├── rag/
│   │   ├── agents/
│   │   └── nlp/
│
├── crawler/
│   └── scripts/
│
└── docker-compose.yml
```

---

# 🚀 5. Công nghệ sử dụng

## Backend
- NestJS
- BullMQ

## Python
- FastAPI
- LangChain / LlamaIndex

## Database
- PostgreSQL
- FAISS

## Infra
- Docker
- Redis

---

# 🧠 6. Lộ trình triển khai

## Phase 1 (MVP)
- NestJS API
- Python AI mock
- Generate report đơn giản

## Phase 2
- Thêm DB
- Lưu report
- Queue job

## Phase 3
- RAG
- Multi-agent
- Crawler real

---

# 🎯 Kết luận

- Node.js → điều phối hệ thống
- Python → xử lý AI
- Queue → xử lý async
- DB → lưu trữ dữ liệu

👉 Đây là nền tảng đủ để scale thành hệ thống production.

