# MongoDB Aggregation Pipeline Practice 🎓
### All 30 Questions | MVC | Class-Based Controllers | 30 Dataset | Postman Ready

---

## 📁 Folder Structure

```
employee-aggregation/
│
├── config/
│   └── db.js                  ← MongoDB connection
│
├── controllers/
│   └── EmployeeController.js  ← Class with 30 methods (one per question)
│
├── models/
│   └── Employee.js            ← Mongoose schema
│
├── routes/
│   └── employeeRoutes.js      ← 30 GET routes mapped to controller
│
├── seed/
│   └── seed.js                ← Inserts 30 sample employees
│
├── utils/
│   ├── asyncHandler.js        ← Wraps async methods (no try/catch needed)
│   └── ApiResponse.js         ← Consistent JSON response format
│
├── .env                       ← PORT + MONGO_URI
├── package.json
├── server.js                  ← Entry point
└── EmployeeAggregation.postman_collection.json
```

---

## 🚀 Setup

```bash
# 1. Install dependencies
npm install

# 2. Make sure MongoDB is running locally
# Default URI: mongodb://localhost:27017/employee_aggregation

# 3. Seed the database (30 employees)
npm run seed

# 4. Start the server
npm run dev      # nodemon (auto-restart)
# or
npm start        # plain node
```

---

## 📮 Postman Setup

1. Open Postman → Import → Upload `EmployeeAggregation.postman_collection.json`
2. The collection variable `base_url` is already set to `http://localhost:3000/api/employees`
3. Run any request!

---

## 📋 All 30 Endpoints

| # | Stage | Endpoint |
|---|-------|----------|
| Q1 | $match | GET `/api/employees/match/it-department` |
| Q2 | $match | GET `/api/employees/match/salary-above-50k` |
| Q3 | $match | GET `/api/employees/match/active` |
| Q4 | $match | GET `/api/employees/match/age-25-to-35` |
| Q5 | $match | GET `/api/employees/match/kolkata-above-40k` |
| Q6 | $group | GET `/api/employees/group/count-by-dept` |
| Q7 | $group | GET `/api/employees/group/total-salary-by-dept` |
| Q8 | $group | GET `/api/employees/group/avg-salary-by-dept` |
| Q9 | $group | GET `/api/employees/group/max-salary-by-dept` |
| Q10 | $group | GET `/api/employees/group/min-salary-by-dept` |
| Q11 | $group | GET `/api/employees/group/count-by-city` |
| Q12 | $group | GET `/api/employees/group/dept-more-than-5` |
| Q13 | $sort | GET `/api/employees/sort/salary-asc` |
| Q14 | $sort | GET `/api/employees/sort/salary-desc` |
| Q15 | $sort | GET `/api/employees/sort/age-desc` |
| Q16 | $sort | GET `/api/employees/sort/dept-then-salary` |
| Q17 | $limit | GET `/api/employees/limit/top-5-highest-paid` |
| Q18 | $limit | GET `/api/employees/limit/first-10` |
| Q19 | $limit | GET `/api/employees/limit/top-3-youngest` |
| Q20 | $skip | GET `/api/employees/skip/skip-first-5` |
| Q21 | $skip | GET `/api/employees/skip/page-2-size-10` |
| Q22 | $skip | GET `/api/employees/skip/page-3-size-20` |
| Q23 | $addFields | GET `/api/employees/addfields/bonus` |
| Q24 | $addFields | GET `/api/employees/addfields/annual-salary` |
| Q25 | $addFields | GET `/api/employees/addfields/salary-category` |
| Q26 | $addFields | GET `/api/employees/addfields/employee-label` |
| Q27 | $sample | GET `/api/employees/sample/random-5` |
| Q28 | $sample | GET `/api/employees/sample/random-3-it` |
| Q29 | Mixed | GET `/api/employees/mixed/top-5-dept-avg-salary` |
| Q30 | Mixed | GET `/api/employees/mixed/department-report` |

---

## 🧠 Key Aggregation Concepts Used

| Concept | Example in this project |
|---------|------------------------|
| `$match` | Filter documents (like SQL WHERE) |
| `$group` | Group + compute (`$sum`, `$avg`, `$max`, `$min`) |
| `$sort` | Order results (1=asc, -1=desc) |
| `$limit` | Take N documents |
| `$skip` | Skip N documents (pagination) |
| `$addFields` | Add computed fields without changing originals |
| `$sample` | Pick N random documents |
| `$cond` | If/else inside aggregation |
| `$multiply` | Math operations |
| `$concat` | Join strings |
| `$project` | Shape output fields |
| `$round` | Round decimals |
| HAVING pattern | `$group` → `$match` on grouped field |
| Pagination formula | `skip = (page - 1) * pageSize` |
