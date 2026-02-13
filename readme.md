# 🚀 Task Management System

A full-stack Task Management System where Admins and Users can manage tasks efficiently using priority metrics like **Urgency, Importance, and Effort**.

This system supports workspace-based collaboration, task assignment with email notifications, and automated reminder emails using a Cron Job.

---

## 📌 Features

### 👤 Authentication
- User Signup & Login
- Admin and User roles
- JWT-based authentication
- Protected routes

---

### 🏢 Workspace Management
- Admin can create a workspace
- Admin can add users to their workspace
- Only workspace members can access its tasks

---

### ✅ Task Management
Both Admin and Users can:
- Create tasks
- Delete tasks
- Mark tasks as completed
- Define task priority using:
  - 🔥 Urgency
  - ⭐ Importance
  - ⚙️ Effort

---

### 📤 Task Assignment
- Admin can assign tasks to users within the workspace
- When a task is assigned:
  - 📧 An email notification is sent instantly to the assigned user

---

### ⏰ Scheduled Email Reminders
- Backend uses a Cron Job
- Runs every day at **9:00 AM**
- Automatically sends reminder emails for pending tasks

Cron Schedule:
