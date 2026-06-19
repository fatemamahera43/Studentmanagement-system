document.addEventListener("DOMContentLoaded", () => {
    const studentForm = document.getElementById("studentForm");
    const studentTable = document.getElementById("studentTable").querySelector("tbody");

    const fetchStudents = async () => {
        const response = await fetch("php/fetch_students.php");
        const students = await response.json();
        studentTable.innerHTML = "";
        students.forEach((student) => {
            const row = `<tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.course}</td>
                <td>
                    <button onclick="deleteStudent(${student.id})">Delete</button>
                </td>
            </tr>`;
            studentTable.innerHTML += row;
        });
    };

    const deleteStudent = async (id) => {
        const formData = new FormData();
        formData.append("id", id);

        await fetch("php/delete_student.php", {
            method: "POST",
            body: formData,
        });

        fetchStudents();
    };

    studentForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const formData = new FormData(studentForm);
        
        await fetch("php/add_student.php", {
            method: "POST",
            body: formData,
        });

        studentForm.reset();
        fetchStudents();
    });

    fetchStudents();
});
