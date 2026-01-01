const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

let student = {
  name: "Spencer",
  department: "IT",
  class: "2nd Year",
};

app.put("/updateStudent", (req, res) => {
  const { department, class: studentClass } = req.body;

  student.department = department;
  student.class = studentClass;

  res.json({
    message: "Student updated successfully",
    student,
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

