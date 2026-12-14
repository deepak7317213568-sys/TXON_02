
const studentList = document.getElementById("studentList");
const studentCount = document.getElementById("studentCount");
const studentForm = document.getElementById("studentForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");
const refreshBtn = document.getElementById("refreshBtn");

// GET API: Load all students
async function loadStudents() {
    studentList.innerHTML = "<p>Loading students...</p>";

    try {
        const response = await fetch("/api/students");

        if (!response.ok) {
            throw new Error("Could not load students.");
        }

        const students = await response.json();

        studentCount.textContent = students.length;

        if (students.length === 0) {
            studentList.innerHTML = "<p>No students found. Add your first student!</p>";
            return;
        }

        studentList.innerHTML = "";

        students.forEach(student => {
            const card = document.createElement("div");
            card.className = "student-card";

            const avatar = document.createElement("div");
            avatar.className = "avatar";
            avatar.textContent = student.name.charAt(0).toUpperCase();

            const info = document.createElement("div");
            info.className = "student-info";

            const name = document.createElement("h3");
            name.textContent = student.name;

            const course = document.createElement("p");
            course.textContent = "Course: " + student.course;

            const email = document.createElement("p");
            email.textContent = "Email: " + student.email;

            info.append(name, course, email);
            card.append(avatar, info);
            studentList.appendChild(card);
        });

    } catch (error) {
        studentList.textContent = "Error loading students. Please try again.";
        console.error(error);
    }
}

// POST API: Add a new student
studentForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!name || !course || !email) {
        formStatus.textContent = "Please fill all fields.";
        formStatus.style.color = "red";
        return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Adding...";
    formStatus.textContent = "";

    try {
        const response = await fetch("/api/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, course, email })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to add student.");
        }

        formStatus.textContent = "Student added successfully!";
        formStatus.style.color = "green";

        studentForm.reset();

        await loadStudents();

    } catch (error) {
        formStatus.textContent = error.message;
        formStatus.style.color = "red";
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Add Student";
    }
});

// Refresh button
refreshBtn.addEventListener("click", loadStudents);

// Load students when page opens
loadStudents();
