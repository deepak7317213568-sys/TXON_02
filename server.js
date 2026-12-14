
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// JSON file location
const filePath = path.join(__dirname, "data", "students.json");

// GET API - All students
app.get("/api/students", (req, res) => {
    const students = JSON.parse(fs.readFileSync(filePath, "utf8"));
    res.json(students);
});

// POST API - Add new student
app.post("/api/students", (req, res) => {
    const { name, course, email } = req.body;

    if (!name || !course || !email) {
        return res.status(400).json({
            message: "Please provide name, course and email."
        });
    }

    const students = JSON.parse(fs.readFileSync(filePath, "utf8"));

    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(student => student.id)) + 1
            : 1,
        name,
        course,
        email
    };

    students.push(newStudent);

    fs.writeFileSync(filePath, JSON.stringify(students, null, 2));

    res.status(201).json({
        message: "Student added successfully!",
        student: newStudent
    });
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
