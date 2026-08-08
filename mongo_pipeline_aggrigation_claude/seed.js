// seed/seed.js
// Run this file with: npm run seed
// It will clear existing employees and insert 30 fresh records

require("dotenv").config({ path: "../.env" });
const mongoose = require("mongoose");
const Employee = require("../models/Employee");

// ─────────────────────────────────────────────
// 30 Employee records covering:
//   - Multiple departments (IT, HR, Finance, Marketing, Sales, Operations)
//   - Multiple cities (Kolkata, Mumbai, Delhi, Bangalore, Chennai, Hyderabad)
//   - Mixed salaries (below 40k, 40k-70k, above 70k)
//   - Mixed ages (22–50)
//   - Mixed statuses (Active / Inactive)
// ─────────────────────────────────────────────
const employees = [
  // ── IT Department ──
  { name: "John",      department: "IT",         salary: 50000,  age: 28, city: "Kolkata",   joiningDate: "2024-01-15", status: "Active"   },
  { name: "Aryan",     department: "IT",         salary: 75000,  age: 32, city: "Mumbai",    joiningDate: "2023-03-10", status: "Active"   },
  { name: "Sneha",     department: "IT",         salary: 38000,  age: 25, city: "Delhi",     joiningDate: "2024-06-01", status: "Active"   },
  { name: "Kiran",     department: "IT",         salary: 90000,  age: 35, city: "Bangalore", joiningDate: "2022-11-20", status: "Active"   },
  { name: "Ravi",      department: "IT",         salary: 45000,  age: 29, city: "Kolkata",   joiningDate: "2023-08-15", status: "Inactive" },
  { name: "Priya",     department: "IT",         salary: 62000,  age: 31, city: "Chennai",   joiningDate: "2023-01-05", status: "Active"   },
  { name: "Dev",       department: "IT",         salary: 80000,  age: 38, city: "Hyderabad", joiningDate: "2021-07-22", status: "Active"   },

  // ── HR Department ──
  { name: "Meera",     department: "HR",         salary: 42000,  age: 27, city: "Mumbai",    joiningDate: "2024-02-10", status: "Active"   },
  { name: "Rajesh",    department: "HR",         salary: 55000,  age: 34, city: "Delhi",     joiningDate: "2022-09-01", status: "Active"   },
  { name: "Anita",     department: "HR",         salary: 36000,  age: 24, city: "Kolkata",   joiningDate: "2024-07-15", status: "Active"   },
  { name: "Suresh",    department: "HR",         salary: 68000,  age: 40, city: "Bangalore", joiningDate: "2020-05-30", status: "Active"   },
  { name: "Pooja",     department: "HR",         salary: 31000,  age: 23, city: "Chennai",   joiningDate: "2024-09-01", status: "Inactive" },

  // ── Finance Department ──
  { name: "Vikram",    department: "Finance",    salary: 85000,  age: 42, city: "Mumbai",    joiningDate: "2019-12-10", status: "Active"   },
  { name: "Nisha",     department: "Finance",    salary: 72000,  age: 36, city: "Delhi",     joiningDate: "2021-04-18", status: "Active"   },
  { name: "Amit",      department: "Finance",    salary: 48000,  age: 30, city: "Kolkata",   joiningDate: "2023-05-20", status: "Active"   },
  { name: "Lalitha",   department: "Finance",    salary: 95000,  age: 45, city: "Bangalore", joiningDate: "2018-03-01", status: "Active"   },
  { name: "Rohit",     department: "Finance",    salary: 39000,  age: 26, city: "Hyderabad", joiningDate: "2024-03-11", status: "Inactive" },

  // ── Marketing Department ──
  { name: "Divya",     department: "Marketing",  salary: 53000,  age: 29, city: "Mumbai",    joiningDate: "2023-02-14", status: "Active"   },
  { name: "Sanjay",    department: "Marketing",  salary: 41000,  age: 27, city: "Kolkata",   joiningDate: "2023-11-01", status: "Active"   },
  { name: "Tara",      department: "Marketing",  salary: 66000,  age: 33, city: "Delhi",     joiningDate: "2022-06-25", status: "Active"   },
  { name: "Harish",    department: "Marketing",  salary: 77000,  age: 39, city: "Chennai",   joiningDate: "2020-10-08", status: "Active"   },
  { name: "Kavya",     department: "Marketing",  salary: 29000,  age: 22, city: "Hyderabad", joiningDate: "2024-08-01", status: "Inactive" },

  // ── Sales Department ──
  { name: "Nikhil",    department: "Sales",      salary: 44000,  age: 28, city: "Kolkata",   joiningDate: "2023-07-20", status: "Active"   },
  { name: "Ritika",    department: "Sales",      salary: 58000,  age: 31, city: "Mumbai",    joiningDate: "2022-12-05", status: "Active"   },
  { name: "Gaurav",    department: "Sales",      salary: 35000,  age: 24, city: "Delhi",     joiningDate: "2024-04-10", status: "Active"   },
  { name: "Deepa",     department: "Sales",      salary: 71000,  age: 37, city: "Bangalore", joiningDate: "2021-01-15", status: "Active"   },

  // ── Operations Department ──
  { name: "Arun",      department: "Operations", salary: 47000,  age: 30, city: "Chennai",   joiningDate: "2023-06-01", status: "Active"   },
  { name: "Shruti",    department: "Operations", salary: 33000,  age: 23, city: "Hyderabad", joiningDate: "2024-05-20", status: "Active"   },
  { name: "Manoj",     department: "Operations", salary: 61000,  age: 35, city: "Kolkata",   joiningDate: "2022-08-11", status: "Active"   },
  { name: "Fatima",    department: "Operations", salary: 82000,  age: 43, city: "Mumbai",    joiningDate: "2019-09-30", status: "Active"   },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB for seeding...");

    // Clear existing data
    await Employee.deleteMany({});
    console.log("🗑️  Cleared existing employees");

    // Insert all 30 records
    const inserted = await Employee.insertMany(employees);
    console.log(`🌱 Successfully seeded ${inserted.length} employees`);

    mongoose.disconnect();
    console.log("🔌 Disconnected. Seeding complete!");
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    process.exit(1);
  }
};

seedDB();
