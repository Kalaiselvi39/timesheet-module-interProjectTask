# Timesheet Reporting Module 

This module is responsible for **fetching timesheet data from the database**, **filtering it dynamically**, and **exporting it in JSON and PDF formats** for both **admin** and **employee** use cases.

---

## Core Responsibilities

### 1. Fetch Data from Database

* Data is read from the `timesheet_punch` table (PostgreSQL)
* Uses the `pg` package and a shared DB connection (`db.js`)

---

### 2. Dynamic Filtering

Supports flexible filtering using query parameters:

* `emp_id`
* `task_id`
* `start_date`
* `end_date`
* `month`
* `year`

Filters are **optional** and combined dynamically in SQL.

---

### 3. JSON APIs

* Returns filtered timesheet data as **structured JSON**
* Used for UI dashboards, testing, or API consumers
* Example use cases:

  * Monthly timesheet view
  * Admin audit view
  * Data validation before PDF generation

---

### 4. PDF Report Generation

* Uses **PDFKit**
* Generates professional, user-friendly PDFs
* Features:

  * Header section (Employee, Task, Date range)
  * Clean table layout
  * Automatic page breaks
  * Date shown as `YYYY-MM-DD`
  * Time shown as `HH:MM`
  * No row border clutter (only header underline)

---

### 5. Admin Reports

Admins can:

* View **monthly reports**
* Filter by **employee / task / date**
* Download **PDF reports** based on filters
* Access both **JSON + PDF** from the same data source

---

### 6. Employee Reports

Employees can:

* Download their **monthly timesheet PDF**
* View filtered records limited to their employee ID

# BASE URL

```
http://localhost:5000
```

---

# EMPLOYEE / GENERAL REPORTS

## Monthly Timesheet (JSON)

**Employee-wise monthly data**

```
GET /api/admin/monthly-timesheet
```

### Query Params (Required)

```
emp_id=EMP001
month=2
year=2025
```

### Example

```
GET /api/admin/monthly-timesheet?emp_id=EMP00001&month=12&year=2025
```

### Response (JSON)

```json
{
  "emp_id": "EMP001",
  "month": 2,
  "year": 2025,
  "total_records": 10,
  "data": [
    {
      "punch_date": "2025-12-01",
      "punch_in": "09:00",
      "punch_out": "17:00",
      "session_hours": "8.00",
      "description": "Task-1: Project setup",
      "task_id": "TASK001"
    }
  ]
}
```

---

## Monthly Timesheet (PDF)

**Direct PDF download**

```
GET /api/admin/monthly/:empId/:year/:month
```

### Example

```
GET /api/admin/monthly/EMP001/2025/2
```

**Returns:** Downloaded PDF
✔ Same data as JSON
✔ Uses `adminPdfGenerator`

---

# ADMIN – FLEXIBLE FILTER REPORTS (JSON)

These filters are **optional & combinable**.

---

## Filter Timesheets (JSON – Dynamic)

```
GET /api/admin/timesheets/filter
```

### Only Employee

```
/timesheets/filter?emp_id=EMP001
```

### Only Task

```
/timesheets/filter?task_id=TASK001
```

### Only Date Range

```
/timesheets/filter?start_date=2025-12-01&end_date=2025-12-31
```

### Employee + Date Range

```
/timesheets/filter?emp_id=EMP001&start_date=2025-12-01&end_date=2025-12-31
```

### Employee + Task

```
/timesheets/filter?emp_id=EMP001&task_id=TASK001
```

### No Filters (All Data)

```
/timesheets/filter
```

### Response (JSON)

```json
{
  "total_records": 4,
  "filters": {
    "emp_id": "EMP001",
    "task_id": "TASK001",
    "start_date": null,
    "end_date": null
  },
  "data": [
    {
      "punch_date": "2025-12-01",
      "punch_in": "09:00",
      "punch_out": "17:00",
      "session_hours": "8.00",
      "description": "Task-1: Project setup",
      "task_id": "TASK001"
    }
  ]
}
```

---

# ADMIN – FLEXIBLE FILTER REPORTS (PDF)

## Filter Timesheets (PDF)

```
GET /api/admin/timesheets/filter/pdf
```

### Same filters as JSON 

```
/timesheets/filter/pdf?emp_id=EMP001
/timesheets/filter/pdf?task_id=TASK001
/timesheets/filter/pdf?start_date=2025-12-01&end_date=2025-12-31
/timesheets/filter/pdf?emp_id=EMP001&task_id=TASK001
```

**Returns:** Downloaded PDF
✔ Same format as Admin Timesheet Report
✔ Header auto-adjusts based on filters

---

# ADMIN – ADVANCED FILTER (POST → PDF)

## Admin Filter Report (PDF – POST)

```
POST /api/admin/timesheet/download
```

### Body (JSON)

```json
{
  "emp_id": "EMP001",
  "task_id": "TASK001",
  "start_date": "2025-12-01",
  "end_date": "2025-12-31"
}
```

**Returns:** PDF
✔ Used for **complex filters**
✔ Best for frontend forms

---

# SUMMARY TABLE

| Feature           | JSON | PDF |
| ----------------- | ---- | --- |
| Monthly Report    | ✅    | ✅   |
| Employee Filter   | ✅    | ✅   |
| Task Filter       | ✅    | ✅   |
| Date Range Filter | ✅    | ✅   |
| Employee + Task   | ✅    | ✅   |
| Employee + Date   | ✅    | ✅   |
| All Records       | ✅    | ✅   |

---

# RECOMMENDED USAGE

* **Frontend table** → JSON endpoints
* **Download / Print** → PDF endpoints
* **Monthly payroll** → `/monthly/:empId/:year/:month`
* **Admin audit** → `/timesheets/filter`

---
