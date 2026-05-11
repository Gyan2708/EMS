import express from "express";

import Employee from "../models/Employee.js";
import Attendance from "../models/Attendance.js";
import LeaveApplication from "../models/LeaveApplication.js";

const router = express.Router();

router.post("/", async (req, res) => {

  try {

    const { message } = req.body;

    const lowerMessage =
      message.toLowerCase();

    // TOTAL EMPLOYEES
    if (
      lowerMessage.includes("total employees")
    ) {

      const totalEmployees =
        await Employee.countDocuments();

      return res.json({
        reply:
          `Total employees are ${totalEmployees}`,
      });
    }

    // FIND EMPLOYEE
    if (
      lowerMessage.includes("find employee")
    ) {

      const name =
        message
          .replace("find employee", "")
          .trim();

      const employee =
        await Employee.findOne({
          firstName: {
            $regex: name,
            $options: "i",
          },
        });

      if (!employee) {

        return res.json({
          reply:
            `No employee found with name ${name}`,
        });
      }

      return res.json({
        reply:
`${employee.firstName} ${employee.lastName}
works in ${employee.department}
department.`,
      });
    }

    // HIGHEST SALARY
    if (
      lowerMessage.includes("highest salary") ||
      lowerMessage.includes("who has highest salary")
    ) {

      const employee =
        await Employee.findOne().sort({
          basicSalary: -1,
        });

      if (!employee) {

        return res.json({
          reply:
            "No employee salary data found",
        });
      }

      return res.json({
        reply:
`${employee.firstName} ${employee.lastName}
has the highest salary of ₹${employee.basicSalary}`,
      });
    }

    // DEPARTMENT COUNT
    if (
      lowerMessage.includes("department")
    ) {

      const departments =
        await Employee.aggregate([
          {
            $group: {
              _id: "$department",
              count: { $sum: 1 },
            },
          },
        ]);

      const text =
        departments
          .map(
            (d) =>
              `${d._id}: ${d.count}`
          )
          .join(", ");

      return res.json({
        reply: text,
      });
    }

    // PENDING LEAVES
    if (
      lowerMessage.includes("pending leave") ||
      lowerMessage.includes("who is on leave") ||
      lowerMessage.includes("employees on leave")
    ) {

      const leaves =
        await LeaveApplication.find({
          status: "PENDING",
        }).populate("employeeId");

      if (leaves.length === 0) {

        return res.json({
          reply:
            "No employees are currently on leave.",
        });
      }

      const names =
        leaves.map(
          (leave) =>
            `${leave.employeeId?.firstName}
${leave.employeeId?.lastName}`
        );

      return res.json({
        reply:
          `Employees on leave:
${names.join(", ")}`,
      });
    }

    // ATTENDANCE SUMMARY
    if (
      lowerMessage.includes("attendance summary")
    ) {

      const total =
        await Attendance.countDocuments();

      return res.json({
        reply:
          `Total attendance records are ${total}`,
      });
    }

    // DEFAULT
    return res.json({
      reply:
        "Ask me about employees, leaves, salary, departments, or attendance.",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      reply: "Server error",
    });
  }
});

export default router;