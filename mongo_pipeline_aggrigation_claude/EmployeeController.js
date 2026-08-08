const Employee = require("../models/Employee");

class EmployeeController {
  // $MATCH

  getITEmployees = async (req, res) => {
    try {
      const data = await Employee.aggregate([{ $match: { department: "IT" } }]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  getSalaryAbove50k = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $match: { salary: { $gt: 50000 } } },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  getActiveEmployees = async (req, res) => {
    try {
      const data = await Employee.aggregate([{ $match: { status: "Active" } }]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  getAgeRange25to35 = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $match: { age: { $gte: 25, $lte: 35 } } },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  getKolkataSalaryAbove40k = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $match: { city: "Kolkata", salary: { $gt: 40000 } } },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  // $GROUP

  countByDepartment = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$department", totalEmployees: { $sum: 1 } } },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  totalSalaryByDepartment = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$department", totalSalary: { $sum: "$salary" } } },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  avgSalaryByDepartment = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$department", averageSalary: { $avg: "$salary" } } },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  maxSalaryByDepartment = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$department", maxSalary: { $max: "$salary" } } },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  minSalaryByDepartment = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$department", minSalary: { $min: "$salary" } } },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  countByCity = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$city", totalEmployees: { $sum: 1 } } },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  departmentsMoreThan5 = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$department", totalEmployees: { $sum: 1 } } },
        { $match: { totalEmployees: { $gt: 5 } } },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  //  $SORT

  sortBySalaryAsc = async (req, res) => {
    try {
      const data = await Employee.aggregate([{ $sort: { salary: 1 } }]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  sortBySalaryDesc = async (req, res) => {
    try {
      const data = await Employee.aggregate([{ $sort: { salary: -1 } }]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  sortByAgeDesc = async (req, res) => {
    try {
      const data = await Employee.aggregate([{ $sort: { age: -1 } }]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  sortByDeptThenSalary = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $sort: { department: 1, salary: -1 } },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  //$LIMIT

  top5HighestPaid = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $sort: { salary: -1 } },
        { $limit: 5 },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  first10Employees = async (req, res) => {
    try {
      const data = await Employee.aggregate([{ $limit: 10 }]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  top3Youngest = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $sort: { age: 1 } },
        { $limit: 3 },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  // $SKIP

  skipFirst5 = async (req, res) => {
    try {
      const data = await Employee.aggregate([{ $skip: 5 }]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  page2Size10 = async (req, res) => {
    try {
      const data = await Employee.aggregate([{ $skip: 10 }, { $limit: 10 }]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  page3Size20 = async (req, res) => {
    try {
      const data = await Employee.aggregate([{ $skip: 40 }, { $limit: 20 }]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  // $ADDFIELDS

  addBonusField = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $addFields: { bonus: { $multiply: ["$salary", 0.1] } } },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  addAnnualSalary = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $addFields: { annualSalary: { $multiply: ["$salary", 12] } } },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  addSalaryCategory = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        {
          $addFields: {
            salaryCategory: {
              $cond: {
                if: { $gt: ["$salary", 70000] },
                then: "High",
                else: {
                  $cond: {
                    if: { $gte: ["$salary", 40000] },
                    then: "Medium",
                    else: "Low",
                  },
                },
              },
            },
          },
        },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  addEmployeeLabel = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        {
          $addFields: {
            employeeLabel: {
              $concat: ["$name", " - ", "$department", " Department"],
            },
          },
        },
        { $project: { name: 1, department: 1, employeeLabel: 1 } },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  //  $SAMPLE

  getRandom5 = async (req, res) => {
    try {
      const data = await Employee.aggregate([{ $sample: { size: 5 } }]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  getRandom3IT = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $match: { department: "IT" } },
        { $sample: { size: 3 } },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  // MIXED

  top5DeptByAvgSalary = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        { $match: { status: "Active" } },
        {
          $group: {
            _id: "$department",
            averageSalary: { $avg: "$salary" },
            totalEmployees: { $sum: 1 },
          },
        },
        { $sort: { averageSalary: -1 } },
        { $limit: 5 },
        {
          $project: {
            _id: 0,
            department: "$_id",
            averageSalary: { $round: ["$averageSalary", 2] },
            totalEmployees: 1,
          },
        },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };

  departmentReport = async (req, res) => {
    try {
      const data = await Employee.aggregate([
        {
          $group: {
            _id: "$department",
            totalEmployees: { $sum: 1 },
            totalSalary: { $sum: "$salary" },
            averageSalary: { $avg: "$salary" },
            maxSalary: { $max: "$salary" },
            minSalary: { $min: "$salary" },
          },
        },
        { $sort: { averageSalary: -1 } },
        {
          $project: {
            _id: 0,
            department: "$_id",
            totalEmployees: 1,
            totalSalary: 1,
            averageSalary: { $round: ["$averageSalary", 2] },
            maxSalary: 1,
            minSalary: 1,
          },
        },
      ]);
      res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  };
}

module.exports = new EmployeeController();
