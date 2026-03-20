# HikeHub Backend — MySQL + Sequelize Conversion

This package converts the uploaded MongoDB/Mongoose backend to **MySQL using Sequelize**.

## Preserved
- same route paths
- same endpoint structure
- same middleware filenames
- same utils filenames
- same main application structure
- same overall response behavior where practical

## Changed
- MongoDB/Mongoose replaced with **MySQL + Sequelize**
- model definitions rewritten for Sequelize
- controller query logic rewritten where needed for Sequelize associations / JSON fields
- IDs use **24-character hex strings** to stay close to MongoDB-style `_id` values

## Installation

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
Copy `.env.example` to `.env`.

Windows PowerShell:
```powershell
Copy-Item .env.example .env
```

macOS/Linux:
```bash
cp .env.example .env
```

Update these values:
```env
PORT=8000
JWT_SECRET=your_secret
FRONTEND_URL=http://localhost:3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=hikehub_db
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_DIALECT=mysql
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your_user
SMTP_PASS=your_pass
```

### 3. Create the database in MySQL
```sql
CREATE DATABASE hikehub_db;
```

### 4. Sync tables
```bash
npm run db:sync
```

### 5. Start the backend
```bash
npm run dev
```

or

```bash
npm start
```

## Notes
- The app auto-runs `sequelize.sync({ alter: true })` on startup.
- Uploaded images are still stored in `public/uploads`.
- Token expiry is handled in code with a 24-hour validity check.
- Nested arrays like `images`, `availability`, `itinerary`, and `inclusions` are stored as **JSON**.
- `CustomTour.itinerary` is stored as JSON and hydrated in controllers.

## Current scope
This is a **Sequelize rewrite** matching the uploaded project structure and routes. It was syntax-checked, but full runtime verification requires a live MySQL server and your SMTP configuration.
