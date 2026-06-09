# 🏥 Admin Panel — Laravel + Inertia.js + React

A full-featured admin panel built with **Laravel 11**, **Inertia.js**, and **React.js** with Tailwind CSS. Covers authentication, user management, doctor management, CMS, revenue dashboards, blog, live chat, and support tickets.

---

## 📋 Table of Contents

- [Tech Stack](#tech-stack)
- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Environment Setup](#environment-setup)
- [Running the Project](#running-the-project)
- [Module Overview](#module-overview)
  - [Authentication](#authentication)
  - [Dashboard](#dashboard)
  - [Menu — Sub Admin](#menu--sub-admin)
  - [Menu — Doctors](#menu--doctors)
  - [Revenue](#revenue)
  - [Blog](#blog)
  - [CMS](#cms)
  - [Support — Chat](#support--chat)
  - [Support — Tickets](#support--tickets)
- [Folder Structure](#folder-structure)
- [Permissions & Roles](#permissions--roles)
- [API Routes](#api-routes)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

---

## 🛠 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Backend    | Laravel 12                          |
| Frontend   | React.js  + Inertia.js               |
| Styling    | Tailwind CSS                      |
| Database   | MySQL 8             |
| Auth       | Laravel Sanctum            |
| Real-time  | Laravel Echo + Pusher (Chat/Tickets)|
| Build Tool | Vite                                |
| Queue      | Laravel Queues (Database / Redis)   |

---

## ✨ Features

- 🔐 Secure admin login with remember me & session management
- 👤 Profile edit with avatar upload & password change
- 👥 Sub-admin management with role-based access control
- 🩺 Doctor profiles — create, edit, delete, status toggle
- 📊 Dashboard with key metrics and charts
- 💰 Revenue reports with date-range filtering and export
- 📝 Blog with rich-text editor, categories, and publish controls
- 🖼 CMS — Slider, Testimonials, and Services management
- 💬 Real-time live chat
- 🎫 Support ticket system with status tracking
- 🌙 Dark mode support

---

## ✅ Requirements

- PHP >= 8.2
- Composer >= 2.x
- Node.js >= 18.x & npm >= 9.x
- MySQL 8+ 
- Redis (optional, for queues & broadcasting)
- Pusher account (or Laravel Reverb) for real-time features

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://oneil1198@bitbucket.org/oneil1198/laravel-inertia.js-admin-panel.git
cd admin-panel
```

### 2. Install PHP dependencies

```bash
composer install
```

### 3. Install Node dependencies

```bash
npm install
```

### 4. Copy environment file

```bash
cp .env.example .env
```

### 5. Generate application key

```bash
php artisan key:generate
```

### 6. Run database migrations and seeders

```bash
php artisan migrate --seed
```

---

## 🔧 Environment Setup

Edit `.env` with your local values:

```env
APP_NAME="Admin Panel"
APP_URL=http://localhost:8000

# Database
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=admin_panel
DB_USERNAME=root
DB_PASSWORD=

# Broadcasting (Chat & Tickets)
BROADCAST_DRIVER=pusher
PUSHER_APP_ID=your-app-id
PUSHER_APP_KEY=your-app-key
PUSHER_APP_SECRET=your-app-secret
PUSHER_APP_CLUSTER=mt1

VITE_PUSHER_APP_KEY="${PUSHER_APP_KEY}"
VITE_PUSHER_APP_CLUSTER="${PUSHER_APP_CLUSTER}"

# Queue (set to "database" or "redis")
QUEUE_CONNECTION=database

# Mail (for ticket notifications)
MAIL_MAILER=smtp
MAIL_HOST=mailpit
MAIL_PORT=1025
MAIL_USERNAME=null
MAIL_PASSWORD=null
```

---

## 🚀 Running the Project

### Development

```bash
# Terminal 1 — Laravel server
php artisan serve

# Terminal 2 — Vite dev server (HMR)
npm run dev

# Terminal 3 — Queue worker (for notifications)
php artisan queue:work
```

Visit: [http://localhost:8000/admin/login](http://localhost:8000/admin/login)

### Production build

```bash
npm run build
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Default admin credentials (after seeding)

```
Email:    admin@yopmail.com
Password: Test@123
```

> ⚠️ Change these immediately after first login.

---

## 📦 Module Overview

---

### 🔐 Authentication

**Routes:** `/admin/login` · `/admin/logout` · `/admin/profile`

| Feature             | Description                                              |
|---------------------|----------------------------------------------------------|
| Login               | Email + password with "remember me" toggle               |
| Logout              | Invalidates session and redirects to login               |
| Profile Edit        | Update name, email, avatar, phone                        |
| Password Change     | Requires current password confirmation                   |

**Files:**
```
app/Http/Controllers/Admin/AuthController.php
app/Http/Controllers/Admin/ProfileController.php
resources/js/Pages/Admin/Auth/Login.jsx
resources/js/Pages/Admin/Profile/Edit.jsx
```

---

### 📊 Dashboard

**Route:** `/admin/dashboard`

Displays an at-a-glance summary:

- Total sub-admins, doctors, blog posts, open tickets
- Revenue chart (monthly, weekly)
- Recent support tickets
- Latest blog posts
- Quick-action shortcuts

**Files:**
```
app/Http/Controllers/Admin/DashboardController.php
resources/js/Pages/Admin/Dashboard/Index.jsx
```

---

### 👥 Menu — Sub Admin

**Routes:** `/admin/sub-admins`

| Action  | Method | Endpoint                   |
|---------|--------|----------------------------|
| List    | GET    | `/admin/sub-admins`        |
| Create  | GET    | `/admin/sub-admins/create` |
| Store   | POST   | `/admin/sub-admins`        |
| Edit    | GET    | `/admin/sub-admins/{id}/edit` |
| Update  | PUT    | `/admin/sub-admins/{id}`   |
| Delete  | DELETE | `/admin/sub-admins/{id}`   |

**Fields:** Name, Email, Password, Role, Status (Active/Inactive), Permissions

**Files:**
```
app/Http/Controllers/Admin/SubAdminController.php
app/Models/SubAdmin.php
resources/js/Pages/Admin/SubAdmins/
  ├── Index.jsx
  ├── Create.jsx
  └── Edit.jsx
```

---

### 🩺 Menu — Doctors

**Routes:** `/admin/doctors`

| Action  | Method | Endpoint                    |
|---------|--------|-----------------------------|
| List    | GET    | `/admin/doctors`            |
| Create  | GET    | `/admin/doctors/create`     |
| Store   | POST   | `/admin/doctors`            |
| Edit    | GET    | `/admin/doctors/{id}/edit`  |
| Update  | PUT    | `/admin/doctors/{id}`       |
| Delete  | DELETE | `/admin/doctors/{id}`       |

**Fields:** Name, Email, Phone, Specialization, Qualification, Bio, Profile Photo, Status, Availability Schedule

**Files:**
```
app/Http/Controllers/Admin/DoctorController.php
app/Models/Doctor.php
resources/js/Pages/Admin/Doctors/
  ├── Index.jsx
  ├── Create.jsx
  └── Edit.jsx
```

---

### 💰 Revenue

**Route:** `/admin/revenue`

- Revenue summary cards (total, monthly, daily)
- Line / bar charts with date-range picker
- Export to CSV / PDF
- Filter by doctor, service, or date range

**Files:**
```
app/Http/Controllers/Admin/RevenueController.php
resources/js/Pages/Admin/Revenue/Index.jsx
```

---

### 📝 Blog

**Routes:** `/admin/blogs`

| Action   | Method | Endpoint                   |
|----------|--------|----------------------------|
| List     | GET    | `/admin/blogs`             |
| Create   | GET    | `/admin/blogs/create`      |
| Store    | POST   | `/admin/blogs`             |
| Edit     | GET    | `/admin/blogs/{id}/edit`   |
| Update   | PUT    | `/admin/blogs/{id}`        |
| Delete   | DELETE | `/admin/blogs/{id}`        |

**Fields:** Title, Slug (auto-generated), Category, Tags, Thumbnail, Body (rich text), Status (Draft/Published), Published At

**Files:**
```
app/Http/Controllers/Admin/BlogController.php
app/Models/Blog.php
resources/js/Pages/Admin/Blogs/
  ├── Index.jsx
  ├── Create.jsx
  └── Edit.jsx
```

---

### 🖼 CMS

**Route:** `/admin/cms`

Three sub-sections:

#### Slider
Manage homepage hero sliders.

| Field        | Type   |
|--------------|--------|
| Title        | Text   |
| Subtitle     | Text   |
| Image        | Upload |
| Button Label | Text   |
| Button URL   | URL    |
| Sort Order   | Number |
| Status       | Toggle |

#### Testimonials
Manage client/patient testimonials displayed on the website.

| Field   | Type   |
|---------|--------|
| Name    | Text   |
| Role    | Text   |
| Message | Textarea |
| Avatar  | Upload |
| Rating  | 1–5    |
| Status  | Toggle |

#### Services
Manage services listed on the website.

| Field       | Type     |
|-------------|----------|
| Title       | Text     |
| Description | Textarea |
| Icon / Image| Upload   |
| Sort Order  | Number   |
| Status      | Toggle   |

**Files:**
```
app/Http/Controllers/Admin/CMS/
  ├── SliderController.php
  ├── TestimonialController.php
  └── ServiceController.php
resources/js/Pages/Admin/CMS/
  ├── Slider/
  ├── Testimonials/
  └── Services/
```

---

### 💬 Support — Chat

**Route:** `/admin/chat`

Real-time live chat between admin / sub-admins and users.

- Contact list with online status indicators
- Message history per conversation
- Emoji picker
- File / image attachments
- Voice message recording & playback
- Video and audio call (WebRTC via Pusher)
- Message read receipts

**Realtime:** Powered by Laravel Echo + Pusher Channels.

**Files:**
```
app/Http/Controllers/Admin/ChatController.php
app/Events/MessageSent.php
resources/js/Pages/Admin/Chat/Index.jsx
resources/js/hooks/useCall.js
resources/js/Components/chat/CallOverlay.jsx
resources/js/Components/chat/AudioBubble.jsx
```

---

### 🎫 Support — Tickets

**Route:** `/admin/tickets`

Full support ticket lifecycle management.

| Status     | Color  |
|------------|--------|
| Open       | 🔵 Blue  |
| In Progress| 🟡 Yellow|
| Resolved   | 🟢 Green |
| Closed     | ⚫ Gray  |

Features:
- Create ticket on behalf of user
- Assign ticket to sub-admin or doctor
- Thread-based reply system
- Priority levels (Low / Medium / High / Urgent)
- Email notifications on status change
- Filter & search by status, assignee, date

**Files:**
```
app/Http/Controllers/Admin/TicketController.php
app/Models/Ticket.php
app/Models/TicketReply.php
resources/js/Pages/Admin/Tickets/
  ├── Index.jsx
  ├── Show.jsx
  └── Create.jsx
```

---

## 📁 Folder Structure

```
├── app/
│   ├── Http/
│   │   ├── Controllers/Admin/
│   │   │   ├── AuthController.php
│   │   │   ├── ProfileController.php
│   │   │   ├── DashboardController.php
│   │   │   ├── SubAdminController.php
│   │   │   ├── DoctorController.php
│   │   │   ├── RevenueController.php
│   │   │   ├── BlogController.php
│   │   │   ├── ChatController.php
│   │   │   ├── TicketController.php
│   │   │   └── CMS/
│   │   └── Middleware/
│   │       └── AdminAuthenticated.php
│   ├── Models/
│   └── Events/
├── database/
│   ├── migrations/
│   └── seeders/
├── resources/
│   └── js/
│       ├── Components/
│       │   ├── common/
│       │   └── chat/
│       ├── Pages/
│       │   └── Admin/
│       │       ├── Auth/
│       │       ├── Dashboard/
│       │       ├── SubAdmins/
│       │       ├── Doctors/
│       │       ├── Revenue/
│       │       ├── Blogs/
│       │       ├── CMS/
│       │       ├── Chat/
│       │       └── Tickets/
│       ├── hooks/
│       ├── icons/
│       ├── layout/
│       └── utils/
├── routes/
│   └── web.php
└── vite.config.js
```

---

## 🛡 Permissions & Roles

| Role      | Dashboard | Sub-Admins | Doctors | Revenue | Blog | CMS | Chat | Tickets |
|-----------|:---------:|:----------:|:-------:|:-------:|:----:|:---:|:----:|:-------:|
| Super Admin | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Sub Admin   | ✅ | ❌ | ✅ | 👁 | ✅ | ❌ | ✅ | ✅ |
| Support     | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |

> ✅ Full access · 👁 Read only · ❌ No access

---

## 🔗 API Routes

Key web routes defined in `routes/web.php`:

```php
Route::prefix('admin')->middleware(['auth:admin'])->group(function () {

    Route::get('/dashboard', [DashboardController::class, 'index'])->name('admin.dashboard');

    // Sub Admins
    Route::resource('sub-admins', SubAdminController::class);

    // Doctors
    Route::resource('doctors', DoctorController::class);

    // Revenue
    Route::get('/revenue', [RevenueController::class, 'index'])->name('admin.revenue');

    // Blog
    Route::resource('blogs', BlogController::class);

    // CMS
    Route::resource('cms/sliders',      CMS\SliderController::class);
    Route::resource('cms/testimonials', CMS\TestimonialController::class);
    Route::resource('cms/services',     CMS\ServiceController::class);

    // Chat
    Route::get('/chat',               [ChatController::class, 'index'])->name('admin.chat');
    Route::post('/chat/send',         [ChatController::class, 'send'])->name('admin.chat.send');

    // Tickets
    Route::resource('tickets', TicketController::class);
    Route::post('tickets/{ticket}/reply', [TicketController::class, 'reply'])->name('admin.tickets.reply');
});
```

---

## 🖼 Screenshots

> Add screenshots to `/public/screenshots/` and reference below.

| Page | Preview |
|------|---------|
| Login | `public/screenshots/login.png` |
| Dashboard | `public/screenshots/dashboard.png` |
| Doctors List | `public/screenshots/doctors.png` |
| Chat | `public/screenshots/chat.png` |
| Tickets | `public/screenshots/tickets.png` |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'feat: add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a pull request

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

> Built with ❤️ using Laravel + Inertia.js + React
