# Backend - Task Manager API

## ⚙️ Setup

```bash
npm install
```

Create `.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Run server:

```bash
npm run dev
```

---

## 🔌 API Endpoints

### Tasks

* **Create Task**

  ```
  POST /api/tasks
  ```

* **Get All Tasks**

  ```
  GET /api/tasks
  ```

* **Update Task Status**

  ```
  PATCH /api/tasks/:id/status
  ```

---

### Activity

* **Get Recent Activities**

  ```
  GET /api/activities
  ```

---

### Stats

* **Get Task Stats**

  ```
  GET /api/tasks/stats
  ```

---

## 📡 WebSocket Events (Emitted)

* `taskCreated`
* `taskUpdated`
* `activityCreated`

---

## 🧠 Notes

* Activities are created on:

  * task creation
  * task status update
* WebSocket emits updates to all connected clients
* MongoDB is used for data storage
