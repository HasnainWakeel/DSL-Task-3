
const courses = [
    { name: "HTML & CSS Fundamentals", instructor: "Sir Ahmed", category: "Web", duration: "4 weeks", students: 120 },
    { name: "JavaScript Essentials", instructor: "Sir Bilal", category: "Web", duration: "6 weeks", students: 98 },
    { name: "React.js Bootcamp", instructor: "Sir Usman", category: "Web", duration: "8 weeks", students: 75 },
    { name: "Node.js & Express", instructor: "Sir Kamran", category: "Web", duration: "6 weeks", students: 60 },
    { name: "MongoDB Basics", instructor: "Sir Tariq", category: "Database", duration: "3 weeks", students: 55 },
    { name: "Python for Beginners", instructor: "Sir Hamza", category: "Data Science", duration: "5 weeks", students: 110 },
    { name: "Data Science with Python", instructor: "Sir Zubair", category: "Data Science", duration: "10 weeks", students: 45 },
    { name: "Machine Learning A-Z", instructor: "Sir Faisal", category: "Data Science", duration: "12 weeks", students: 38 },
    { name: "Flutter App Development", instructor: "Sir Adnan", category: "Mobile", duration: "8 weeks", students: 52 },
    { name: "React Native", instructor: "Sir Imran", category: "Mobile", duration: "7 weeks", students: 44 },
    { name: "UI/UX Design Principles", instructor: "Sir Salman", category: "Design", duration: "5 weeks", students: 88 },
    { name: "Figma Masterclass", instructor: "Sir Waqar", category: "Design", duration: "4 weeks", students: 76 },
    { name: "Next.js Advanced", instructor: "Sir Ahmed", category: "Web", duration: "6 weeks", students: 41 },
    { name: "TypeScript Fundamentals", instructor: "Sir Bilal", category: "Web", duration: "4 weeks", students: 63 },
    { name: "Firebase & Cloud", instructor: "Sir Usman", category: "Web", duration: "3 weeks", students: 57 },
];

const tbody = document.getElementById('tableBody');
const categoryMap = { Web: 'badge-web', 'Data Science': 'badge-ds', Mobile: 'badge-mobile', Design: 'badge-design', Database: 'badge-ds' };

courses.forEach((course, i) => {
    tbody.innerHTML += `<tr>
                <td>${i + 1}</td>
                <td>${course.name}</td>
                <td>${course.instructor}</td>
                <td><span class="badge ${categoryMap[course.category] || 'badge-web'}">${course.category}</span></td>
                <td>${course.duration}</td>
                <td>${course.students}</td>
            </tr>`;
});

function exportToExcel() {
    const data = courses.map((course, i) => ({
        "#": i + 1,
        "Course Name": course.name,
        "Instructor": course.instructor,
        "Category": course.category,
        "Duration": course.duration,
        "Students Enrolled": course.students
    }));
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Courses");
    XLSX.writeFile(workbook, "DSL_Courses_Export.xlsx");
}