
const students = [
    {
        name: "Mina Melad",
        age: 18,
        department: "Computer Science",
        university: "BaniSuef University",
        year: "First Year",
        image: "https://i.pravatar.cc/700?img=12",
        about: "I am Mina, a computer science student passionate about technology, programming and building creative digital experiences. I enjoy learning new things and turning ideas into real projects.",
        skills: ["HTML", "CSS", "JavaScript", "Problem Solving", "Teamwork"],
        hobbies: ["Football", "Reading", "Photography", "Gaming"],
        email: "mina1992008@gmail.com",
        phone: "+201220792204",
        social: "https://www.instagram.com/mina.melad?knvt=MXJzaG5wcmxubXFhNg=="
    },
    {
        name: "Sara Ali",
        age: 19,
        department: "Information Technology",
        university: "Ain Shams University",
        year: "First Year",
        image: "https://i.pravatar.cc/700?img=47",
        about: "I am Sara, an ambitious student interested in web development and creative design. I believe that creativity and technology can work together to create amazing experiences.",
        skills: ["HTML", "CSS", "UI Design", "Communication", "Creativity"],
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
        image: "https://i.pravatar.cc/700?img=13",
        about: "I am Omar, an engineering student who enjoys solving problems and exploring innovative technologies. I always look for opportunities to improve my knowledge.",
        skills: ["AutoCAD", "Mathematics", "Teamwork", "Design"],
        hobbies: ["Football", "Chess", "Traveling"],
        email: "omar@example.com",
        phone: "+201000000003",
        social: "https://www.linkedin.com/"
    },
    {
        name: "Mariam Samir",
        age: 20,
        department: "Business Administration",
        university: "Cairo University",
        year: "Second Year",
        image: "https://i.pravatar.cc/700?img=44",
        about: "I am Mariam, a business student interested in management, entrepreneurship and marketing. I enjoy working with people and developing new ideas.",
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
        image: "https://i.pravatar.cc/700?img=14",
        about: "I am Youssef, a technology enthusiast who loves programming and building useful applications. My goal is to become a professional software developer.",
        skills: ["Python", "Java", "HTML", "Databases", "Git"],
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
        image: "https://i.pravatar.cc/700?img=45",
        about: "I am Nour, a creative student who enjoys photography, storytelling and digital media. I love expressing ideas through visual content.",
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
        image: "https://i.pravatar.cc/700?img=15",
        about: "I am Khaled, interested in data, information systems and modern technology. I enjoy analyzing problems and finding smart solutions.",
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
        image: "https://i.pravatar.cc/700?img=48",
        about: "I am Farah, passionate about graphic design and visual communication. I enjoy creating beautiful designs and expressing ideas through art.",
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
        image: "https://i.pravatar.cc/700?img=16",
        about: "I am Mostafa, an engineering student who enjoys technical challenges, research and teamwork. I always aim to develop my practical skills.",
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
        image: "https://i.pravatar.cc/700?img=49",
        about: "I am Laila, excited about learning programming and exploring the world of technology. I enjoy creative challenges and developing new skills.",
        skills: ["HTML", "CSS", "JavaScript", "Communication"],
        hobbies: ["Reading", "Drawing", "Music"],
        email: "laila@example.com",
        phone: "+201000000010",
        social: "https://www.instagram.com/"
    }
];

// ELEMENTS
const studentsGrid = document.getElementById("studentsGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");

const overlay = document.getElementById("profileOverlay");
const closeButton = document.getElementById("closeProfile");

const previousButton = document.getElementById("previousStudent");
const nextButton = document.getElementById("nextStudent");

let currentStudent = 0;

// CREATE STUDENT CARDS
function renderStudents(list = students) {
    studentsGrid.replaceChildren();

    list.forEach((student, index) => {
        const realIndex = students.indexOf(student);

        const card = document.createElement("article");
        card.className = "student-card";
        card.style.animationDelay = `${index * 0.07}s`;
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `View ${student.name}'s profile`);

        const image = document.createElement("img");
        image.className = "student-image";
        image.src = student.image;
        image.alt = student.name;
        image.loading = "lazy";

        const content = document.createElement("div");
        content.className = "card-content";

        const number = document.createElement("span");
        number.className = "card-number";
        number.textContent = `STUDENT / ${String(realIndex + 1).padStart(2, "0")}`;

        const name = document.createElement("h3");
        name.textContent = student.name;

        const department = document.createElement("p");
        department.textContent = student.department;

        const footer = document.createElement("div");
        footer.className = "card-footer";

        const badge = document.createElement("span");
        badge.className = "student-badge";
        badge.textContent = student.year;

        const arrow = document.createElement("span");
        arrow.className = "card-arrow";
        arrow.textContent = "↗";

        footer.append(badge, arrow);
        content.append(number, name, department, footer);
        card.append(image, content);

        card.addEventListener("click", () => openProfile(realIndex));

        card.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openProfile(realIndex);
            }
        });

        studentsGrid.appendChild(card);
    });

    emptyState.classList.toggle("show", list.length === 0);
}

// POPULATE LISTS
function populateList(elementId, items) {
    const container = document.getElementById(elementId);
    container.replaceChildren();

    items.forEach(item => {
        const tag = document.createElement("span");
        tag.textContent = item;
        container.appendChild(tag);
    });
}

// OPEN PROFILE
function openProfile(index) {
    currentStudent = index;
    updateProfile();

    overlay.classList.add("active");
    document.body.classList.add("modal-open");

    closeButton.focus();
}

// UPDATE PROFILE
function updateProfile() {
    const student = students[currentStudent];

    document.getElementById("profileIndex").textContent =
        `PROFILE ${String(currentStudent + 1).padStart(2, "0")} / ${students.length}`;

    document.getElementById("portraitNumber").textContent =
        String(currentStudent + 1).padStart(2, "0");

    const image = document.getElementById("detailImage");
    image.src = student.image;
    image.alt = student.name;

    document.getElementById("detailName").textContent = student.name;
    document.getElementById("detailDepartment").textContent = student.department;

    document.getElementById("detailAge").textContent = `${student.age} Years Old`;
    document.getElementById("detailAcademicYear").textContent = student.year;
    document.getElementById("detailUniversity").textContent = student.university;

    document.getElementById("detailAbout").textContent = student.about;

    populateList("detailSkills", student.skills);
    populateList("detailHobbies", student.hobbies);

    document.getElementById("detailEmail").textContent =
        `✉  ${student.email}`;

    document.getElementById("detailPhone").textContent =
        `☎  ${student.phone}`;

    const social = document.getElementById("detailSocial");
    social.href = student.social;

    previousButton.disabled = currentStudent === 0;
    nextButton.disabled = currentStudent === students.length - 1;
}

// CLOSE PROFILE
function closeProfile() {
    overlay.classList.remove("active");
    document.body.classList.remove("modal-open");
}

// NAVIGATION
function showPrevious() {
    if (currentStudent > 0) {
        currentStudent--;
        updateProfile();
    }
}

function showNext() {
    if (currentStudent < students.length - 1) {
        currentStudent++;
        updateProfile();
    }
}

// SEARCH
searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();

    const filtered = students.filter(student =>
        student.name.toLowerCase().includes(query) ||
        student.department.toLowerCase().includes(query) ||
        student.university.toLowerCase().includes(query)
    );

    renderStudents(filtered);
});

// EVENTS
closeButton.addEventListener("click", closeProfile);
previousButton.addEventListener("click", showPrevious);
nextButton.addEventListener("click", showNext);

overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
        closeProfile();
    }
});

document.addEventListener("keydown", (event) => {
    if (!overlay.classList.contains("active")) return;

    if (event.key === "Escape") closeProfile();
    if (event.key === "ArrowLeft") showPrevious();
    if (event.key === "ArrowRight") showNext();
});

// INITIALIZE
renderStudents();
