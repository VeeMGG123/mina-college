
const students = [
    {
        name: "Ahmed Mohamed",
        age: 20,
        department: "Computer Science",
        university: "Cairo University",
        year: "Second Year",
        image: "https://i.pravatar.cc/300?img=12",
        about: "I am Ahmed, a computer science student who loves technology and programming.",
        skills: ["HTML", "CSS", "JavaScript", "Problem Solving"],
        hobbies: ["Reading", "Football", "Gaming"],
        email: "ahmed@example.com",
        phone: "+201000000001",
        social: "https://www.linkedin.com/"
    },
    {
        name: "Sara Ali",
        age: 19,
        department: "Information Technology",
        university: "Ain Shams University",
        year: "First Year",
        image: "https://i.pravatar.cc/300?img=47",
        about: "I am Sara, passionate about web development and creative design.",
        skills: ["HTML", "CSS", "UI Design", "Communication"],
        hobbies: ["Drawing", "Reading", "Photography"],
        email: "sara@example.com",
        phone: "+201000000002",
        social: "https://www.instagram.com/"
    },
    {
        name: "Omar Hassan",
        age: 21,
        department: "Engineering",
        university: "Helwan University",
        year: "Third Year",
        image: "https://i.pravatar.cc/300?img=13",
        about: "I enjoy engineering, technology and discovering new ideas.",
        skills: ["AutoCAD", "Mathematics", "Teamwork", "Design"],
        hobbies: ["Football", "Chess", "Traveling"],
        email: "omar@example.com",
        phone: "+201000000003",
        social: "https://www.facebook.com/"
    },
    {
        name: "Mariam Samir",
        age: 20,
        department: "Business Administration",
        university: "Cairo University",
        year: "Second Year",
        image: "https://i.pravatar.cc/300?img=44",
        about: "I am interested in business, management and entrepreneurship.",
        skills: ["Leadership", "Marketing", "Planning", "Communication"],
        hobbies: ["Cooking", "Reading", "Music"],
        email: "mariam@example.com",
        phone: "+201000000004",
        social: "https://www.instagram.com/"
    },
    {
        name: "Youssef Adel",
        age: 22,
        department: "Computer Science",
        university: "Mansoura University",
        year: "Fourth Year",
        image: "https://i.pravatar.cc/300?img=14",
        about: "I love programming and building useful applications.",
        skills: ["Python", "Java", "HTML", "Databases"],
        hobbies: ["Gaming", "Swimming", "Reading"],
        email: "youssef@example.com",
        phone: "+201000000005",
        social: "https://www.linkedin.com/"
    },
    {
        name: "Nour Ahmed",
        age: 19,
        department: "Media",
        university: "Ain Shams University",
        year: "First Year",
        image: "https://i.pravatar.cc/300?img=45",
        about: "I enjoy photography, storytelling and creative media.",
        skills: ["Photography", "Editing", "Writing", "Creativity"],
        hobbies: ["Drawing", "Music", "Traveling"],
        email: "nour@example.com",
        phone: "+201000000006",
        social: "https://www.instagram.com/"
    },
    {
        name: "Khaled Mahmoud",
        age: 21,
        department: "Information Systems",
        university: "Helwan University",
        year: "Third Year",
        image: "https://i.pravatar.cc/300?img=15",
        about: "I am interested in data, systems and modern technology.",
        skills: ["SQL", "Python", "Excel", "Problem Solving"],
        hobbies: ["Chess", "Football", "Traveling"],
        email: "khaled@example.com",
        phone: "+201000000007",
        social: "https://www.linkedin.com/"
    },
    {
        name: "Farah Mostafa",
        age: 20,
        department: "Graphic Design",
        university: "Cairo University",
        year: "Second Year",
        image: "https://i.pravatar.cc/300?img=48",
        about: "I love creating visual designs and expressing ideas through art.",
        skills: ["Photoshop", "Illustrator", "Creativity", "Design"],
        hobbies: ["Painting", "Photography", "Reading"],
        email: "farah@example.com",
        phone: "+201000000008",
        social: "https://www.behance.net/"
    },
    {
        name: "Mostafa Ibrahim",
        age: 22,
        department: "Engineering",
        university: "Alexandria University",
        year: "Fourth Year",
        image: "https://i.pravatar.cc/300?img=16",
        about: "I am an engineering student who enjoys solving technical problems.",
        skills: ["Mathematics", "AutoCAD", "Teamwork", "Research"],
        hobbies: ["Swimming", "Football", "Gaming"],
        email: "mostafa@example.com",
        phone: "+201000000009",
        social: "https://www.linkedin.com/"
    },
    {
        name: "Laila Hassan",
        age: 19,
        department: "Computer Science",
        university: "Alexandria University",
        year: "First Year",
        image: "https://i.pravatar.cc/300?img=49",
        about: "I am excited to learn programming and develop my technical skills.",
        skills: ["HTML", "CSS", "JavaScript", "Communication"],
        hobbies: ["Reading", "Drawing", "Music"],
        email: "laila@example.com",
        phone: "+201000000010",
        social: "https://www.instagram.com/"
    }
];

const studentsGrid = document.getElementById("studentsGrid");
const modal = document.getElementById("profileModal");
const closeModal = document.getElementById("closeModal");

// Display student cards
students.forEach((student, index) => {
    const card = document.createElement("div");
    card.className = "student-card";

    const image = document.createElement("img");
    image.src = student.image;
    image.alt = student.name;
    image.loading = "lazy";

    const name = document.createElement("h2");
    name.textContent = student.name;

    const department = document.createElement("p");
    department.textContent = student.department;

    card.append(image, name, department);

    card.addEventListener("click", () => {
        showProfile(index);
    });

    studentsGrid.appendChild(card);
});

// Show student information
function showProfile(index) {
    const student = students[index];

    document.getElementById("profileImage").src = student.image;
    document.getElementById("profileImage").alt = student.name;
    document.getElementById("studentName").textContent = student.name;

    document.getElementById("age").textContent = student.age;
    document.getElementById("department").textContent = student.department;
    document.getElementById("university").textContent = student.university;
    document.getElementById("academicYear").textContent = student.year;

    document.getElementById("about").textContent = student.about;

    document.getElementById("email").textContent = student.email;
    document.getElementById("phone").textContent = student.phone;

    const skillsList = document.getElementById("skills");
    const hobbiesList = document.getElementById("hobbies");

    skillsList.replaceChildren();
    hobbiesList.replaceChildren();

    student.skills.forEach(skill => {
        const li = document.createElement("li");
        li.textContent = skill;
        skillsList.appendChild(li);
    });

    student.hobbies.forEach(hobby => {
        const li = document.createElement("li");
        li.textContent = hobby;
        hobbiesList.appendChild(li);
    });

    const socialLink = document.getElementById("socialLink");
    socialLink.href = student.social;

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

// Close modal
function hideProfile() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
}

closeModal.addEventListener("click", hideProfile);

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        hideProfile();
    }
});

// Close using Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        hideProfile();
    }
});
