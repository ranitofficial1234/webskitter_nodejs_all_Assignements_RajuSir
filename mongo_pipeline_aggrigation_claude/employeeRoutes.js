// routes/employeeRoutes.js
// Maps every URL endpoint → controller method
// All 30 questions get their own GET route

const express = require("express");
const router = express.Router();
const controller = require("../controllers/EmployeeController");

// ── $MATCH routes (Q1–Q5) ──────────────────────────────────────
router.get("/match/it-department",        controller.getITEmployees);         // Q1
router.get("/match/salary-above-50k",     controller.getSalaryAbove50k);      // Q2
router.get("/match/active",               controller.getActiveEmployees);     // Q3
router.get("/match/age-25-to-35",         controller.getAgeRange25to35);      // Q4
router.get("/match/kolkata-above-40k",    controller.getKolkataSalaryAbove40k); // Q5

// ── $GROUP routes (Q6–Q12) ────────────────────────────────────
router.get("/group/count-by-dept",        controller.countByDepartment);      // Q6
router.get("/group/total-salary-by-dept", controller.totalSalaryByDepartment);// Q7
router.get("/group/avg-salary-by-dept",   controller.avgSalaryByDepartment);  // Q8
router.get("/group/max-salary-by-dept",   controller.maxSalaryByDepartment);  // Q9
router.get("/group/min-salary-by-dept",   controller.minSalaryByDepartment);  // Q10
router.get("/group/count-by-city",        controller.countByCity);            // Q11
router.get("/group/dept-more-than-5",     controller.departmentsMoreThan5);   // Q12

// ── $SORT routes (Q13–Q16) ────────────────────────────────────
router.get("/sort/salary-asc",            controller.sortBySalaryAsc);        // Q13
router.get("/sort/salary-desc",           controller.sortBySalaryDesc);       // Q14
router.get("/sort/age-desc",              controller.sortByAgeDesc);          // Q15
router.get("/sort/dept-then-salary",      controller.sortByDeptThenSalary);   // Q16

// ── $LIMIT routes (Q17–Q19) ───────────────────────────────────
router.get("/limit/top-5-highest-paid",   controller.top5HighestPaid);        // Q17
router.get("/limit/first-10",             controller.first10Employees);       // Q18
router.get("/limit/top-3-youngest",       controller.top3Youngest);           // Q19

// ── $SKIP routes (Q20–Q22) ────────────────────────────────────
router.get("/skip/skip-first-5",          controller.skipFirst5);             // Q20
router.get("/skip/page-2-size-10",        controller.page2Size10);            // Q21
router.get("/skip/page-3-size-20",        controller.page3Size20);            // Q22

// ── $ADDFIELDS routes (Q23–Q26) ───────────────────────────────
router.get("/addfields/bonus",            controller.addBonusField);          // Q23
router.get("/addfields/annual-salary",    controller.addAnnualSalary);        // Q24
router.get("/addfields/salary-category",  controller.addSalaryCategory);      // Q25
router.get("/addfields/employee-label",   controller.addEmployeeLabel);       // Q26

// ── $SAMPLE routes (Q27–Q28) ──────────────────────────────────
router.get("/sample/random-5",            controller.getRandom5);             // Q27
router.get("/sample/random-3-it",         controller.getRandom3IT);           // Q28

// ── Mixed Aggregation routes (Q29–Q30) ────────────────────────
router.get("/mixed/top-5-dept-avg-salary", controller.top5DeptByAvgSalary);  // Q29
router.get("/mixed/department-report",    controller.departmentReport);       // Q30

module.exports = router;
