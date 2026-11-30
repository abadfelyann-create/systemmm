// ========================================
// STUDENTHUB - MAIN JAVASCRIPT
// ========================================

const STORAGE = {
    tasks: "studenthub_tasks",
    classes: "studenthub_classes",
    grades: "studenthub_grades",
    notes: "studenthub_notes"
};

function makeId() {
    return Date.now().toString(36) +
        Math.random().toString(36).slice(2, 8);
}

function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        return fallback;
    }
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function todayString() {
    return new Date().toISOString().slice(0, 10);
}

// ========================================
// SAMPLE DATA
// ========================================

const sampleTasks = [
    {
        id: makeId(),
        title: "Complete HTML Activity",
        description: "Finish the activity about HTML elements.",
        due: todayString(),
        priority: "High",
        completed: false
    },
    {
        id: makeId(),
        title: "Review JavaScript",
        description: "Study variables, functions, and arrays.",
        due: "",
        priority: "Medium",
        completed: false
    },
    {
        id: makeId(),
        title: "Prepare Research Paper",
        description: "Create the first draft of the research paper.",
        due: "",
        priority: "High",
        completed: false
    },
    {
        id: makeId(),
        title: "Read Chapter 3",
        description: "Read and summarize the assigned chapter.",
        due: "",
        priority: "Low",
        completed: true
    },
    {
        id: makeId(),
        title: "Submit Programming Exercise",
        description: "Complete the programming exercise.",
        due: "",
        priority: "Medium",
        completed: false
    }
];

const sampleClasses = [
    {
        id: makeId(),
        name: "Web Development",
        instructor: "Prof. Santos",
        day: "Monday",
        start: "08:00",
        end: "10:00",
        room: "Computer Lab 1"
    },
    {
        id: makeId(),
        name: "Database Management",
        instructor: "Prof. Reyes",
        day: "Tuesday",
        start: "10:00",
        end: "12:00",
        room: "Room 203"
    },
    {
        id: makeId(),
        name: "Object Oriented Programming",
        instructor: "Prof. Cruz",
        day: "Wednesday",
        start: "13:00",
        end: "15:00",
        room: "Computer Lab 2"
    },
    {
        id: makeId(),
        name: "Networking",
        instructor: "Prof. Garcia",
        day: "Thursday",
        start: "08:00",
        end: "10:00",
        room: "Room 105"
    },
    {
        id: makeId(),
        name: "System Analysis",
        instructor: "Prof. Dela Cruz",
        day: "Friday",
        start: "13:00",
        end: "15:00",
        room: "Room 204"
    }
];

const sampleGrades = [
    { id: makeId(), subject: "Web Development", score: 92 },
    { id: makeId(), subject: "Programming 2", score: 90 },
    { id: makeId(), subject: "Database Management", score: 88 },
    { id: makeId(), subject: "Networking", score: 91 },
    { id: makeId(), subject: "System Analysis", score: 89 }
];

const sampleNotes = [
    {
        id: makeId(),
        title: "HTML Basics",
        content: "HTML stands for HyperText Markup Language. It is used to structure web pages.\n\nCommon tags: html, head, body, h1, p, a, img.",
        date: new Date().toLocaleDateString()
    },
    {
        id: makeId(),
        title: "CSS Reviewer",
        content: "CSS stands for Cascading Style Sheets.\n\nIt controls the design, colors, spacing, layout, and appearance of web pages.",
        date: new Date().toLocaleDateString()
    },
    {
        id: makeId(),
        title: "JavaScript Notes",
        content: "JavaScript adds functionality to websites.\n\nVariables: let, const, var.\nFunctions: reusable blocks of code.",
        date: new Date().toLocaleDateString()
    },
    {
        id: makeId(),
        title: "Database Concepts",
        content: "A database stores organized information.\n\nImportant concepts: tables, records, fields, primary keys, and relationships.",
        date: new Date().toLocaleDateString()
    },
    {
        id: makeId(),
        title: "Study Reminders",
        content: "1. Review lessons daily.\n2. Complete activities on time.\n3. Take short breaks.\n4. Prepare before examinations.\n5. Get enough sleep.",
        date: new Date().toLocaleDateString()
    }
];

let tasks = loadData(STORAGE.tasks, sampleTasks);
let classes = loadData(STORAGE.classes, sampleClasses);
let grades = loadData(STORAGE.grades, sampleGrades);
let notes = loadData(STORAGE.notes, sampleNotes);

saveData(STORAGE.tasks, tasks);
saveData(STORAGE.classes, classes);
saveData(STORAGE.grades, grades);
saveData(STORAGE.notes, notes);

// ========================================
// PAGE NAVIGATION
// ========================================

const pageInfo = {
    dashboard: {
        title: "Dashboard",
        subtitle: "Welcome back! Let's make today productive."
    },
    tasks: {
        title: "Task Manager",
        subtitle: "Manage your school activities and deadlines."
    },
    schedule: {
        title: "Class Schedule",
        subtitle: "Organize your classes and subjects."
    },
    grades: {
        title: "Grade Calculator",
        subtitle: "Track your academic performance."
    },
    notes: {
        title: "My Notes",
        subtitle: "Keep your important notes organized."
    },
    ai: {
        title: "AI Assistant",
        subtitle: "Your personal study companion."
    },
    sponsored: {
        title: "Sponsored Corner",
        subtitle: "Explore sample student advertisements."
    }
};

function showPage(pageId) {
    const page = document.getElementById(pageId);

    if (!page) return;

    document.querySelectorAll(".page").forEach(section => {
        section.classList.remove("active");
    });

    page.classList.add("active");

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageId
        );
    });

    document.getElementById("pageTitle").textContent =
        pageInfo[pageId].title;

    document.getElementById("pageSubtitle").textContent =
        pageInfo[pageId].subtitle;

    document.getElementById("sidebar").classList.remove("open");

    if (pageId === "dashboard") renderDashboard();
    if (pageId === "tasks") renderTasks();
    if (pageId === "schedule") renderClasses();
    if (pageId === "grades") renderGrades();
    if (pageId === "notes") renderNotes();
}

document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.page);
    });
});

document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
});

// ========================================
// DATE AND TOAST
// ========================================

document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });

let toastTimer;

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// ========================================
// MODALS
// ========================================

function openModal(id) {
    document.getElementById(id).classList.add("show");
}

function closeModal(id) {
    document.getElementById(id).classList.remove("show");
}

document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.classList.remove("show");
        }
    });
});

// ========================================
// DASHBOARD
// ========================================

function renderDashboard() {
    const completed = tasks.filter(task => task.completed).length;

    const percentage = tasks.length
        ? Math.round((completed / tasks.length) * 100)
        : 0;

    document.getElementById("totalTasks").textContent = tasks.length;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("totalClasses").textContent = classes.length;
    document.getElementById("totalNotes").textContent = notes.length;

    document.getElementById("progressText").textContent =
        percentage + "%";

    document.getElementById("progressBar").style.width =
        percentage + "%";

    const container = document.getElementById("dashboardTasks");

    const recent = [...tasks].slice(-5).reverse();

    if (!recent.length) {
        container.innerHTML = emptyState(
            "fa-list-check",
            "No tasks yet. Add your first task!"
        );
        return;
    }

    container.innerHTML = recent.map(task => `
        <div class="activity-item">
            <div class="activity-icon">
                <i class="fa-solid fa-list-check"></i>
            </div>
            <div>
                <strong>${escapeHTML(task.title)}</strong>
                <small>${task.completed ? "Completed" : "Pending"}</small>
            </div>
        </div>
    `).join("");
}

// ========================================
// EMPTY STATE
// ========================================

function emptyState(icon, message) {
    return `
        <div class="empty-state">
            <i class="fa-solid ${icon}"></i>
            <p>${escapeHTML(message)}</p>
        </div>
    `;
}

// ========================================
// TASK MANAGER
// ========================================

function renderTasks() {
    const container = document.getElementById("taskList");
    const search = document.getElementById("taskSearch").value.toLowerCase();
    const filter = document.getElementById("taskFilter").value;

    const filtered = tasks.filter(task => {
        const matchesSearch =
            task.title.toLowerCase().includes(search) ||
            (task.description || "").toLowerCase().includes(search);

        const matchesFilter =
            filter === "all" ||
            (filter === "completed" && task.completed) ||
            (filter === "pending" && !task.completed);

        return matchesSearch && matchesFilter;
    });

    if (!filtered.length) {
        container.innerHTML = emptyState(
            "fa-clipboard-list",
            "No matching tasks found."
        );
        return;
    }

    container.innerHTML = filtered.map(task => `
        <div class="task-card ${task.completed ? "done" : ""}">

            <input
                class="task-check"
                type="checkbox"
                ${task.completed ? "checked" : ""}
                onchange="toggleTask('${task.id}')"
                aria-label="Mark task complete"
            >

            <div class="task-info">
                <h4>${escapeHTML(task.title)}</h4>
                <p>${escapeHTML(task.description || "No description")}</p>

                <div class="task-meta">
                    <span class="priority ${escapeHTML(task.priority)}">
                        ${escapeHTML(task.priority)} Priority
                    </span>

                    <span class="status-badge">
                        ${task.due ? "Due: " + escapeHTML(task.due) : "No due date"}
                    </span>
                </div>
            </div>

            <div class="task-actions">
                <button class="icon-btn" onclick="editTask('${task.id}')" aria-label="Edit task">
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button class="icon-btn delete" onclick="deleteTask('${task.id}')" aria-label="Delete task">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>

        </div>
    `).join("");
}

document.getElementById("taskSearch").addEventListener("input", renderTasks);
document.getElementById("taskFilter").addEventListener("change", renderTasks);

document.getElementById("taskForm").addEventListener("submit", event => {
    event.preventDefault();

    const id = document.getElementById("taskId").value;

    const taskData = {
        id: id || makeId(),
        title: document.getElementById("taskTitle").value.trim(),
        description: document.getElementById("taskDescription").value.trim(),
        due: document.getElementById("taskDue").value,
        priority: document.getElementById("taskPriority").value,
        completed: false
    };

    if (!taskData.title) return;

    if (id) {
        const oldTask = tasks.find(task => task.id === id);

        if (oldTask) {
            taskData.completed = oldTask.completed;
            tasks = tasks.map(task => task.id === id ? taskData : task);
        }

        showToast("Task updated successfully!");
    } else {
        tasks.unshift(taskData);
        showToast("New task added!");
    }

    saveData(STORAGE.tasks, tasks);

    event.target.reset();
    document.getElementById("taskId").value = "";

    closeModal("taskModal");
    renderTasks();
    renderDashboard();
});

function editTask(id) {
    const task = tasks.find(item => item.id === id);

    if (!task) return;

    document.getElementById("taskId").value = task.id;
    document.getElementById("taskTitle").value = task.title;
    document.getElementById("taskDescription").value = task.description;
    document.getElementById("taskDue").value = task.due || "";
    document.getElementById("taskPriority").value = task.priority;

    document.getElementById("taskModalTitle").textContent = "Edit Task";

    openModal("taskModal");
}

function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }

        return task;
    });

    saveData(STORAGE.tasks, tasks);

    renderTasks();
    renderDashboard();
}

function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) return;

    tasks = tasks.filter(task => task.id !== id);

    saveData(STORAGE.tasks, tasks);

    renderTasks();
    renderDashboard();

    showToast("Task deleted.");
}

// ========================================
// CLASS SCHEDULE
// ========================================

function formatTime(time) {
    if (!time) return "";

    const [hour, minute] = time.split(":");
    const date = new Date();

    date.setHours(Number(hour), Number(minute));

    return date.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit"
    });
}

function renderClasses() {
    const container = document.getElementById("scheduleList");

    const days = [
        "Monday", "Tuesday", "Wednesday",
        "Thursday", "Friday", "Saturday", "Sunday"
    ];

    const ordered = [...classes].sort((a, b) => {
        const dayDifference = days.indexOf(a.day) - days.indexOf(b.day);
        return dayDifference || a.start.localeCompare(b.start);
    });

    if (!ordered.length) {
        container.innerHTML = emptyState(
            "fa-calendar",
            "No classes added yet."
        );
        return;
    }

    container.innerHTML = ordered.map(item => `
        <div class="class-card">
            <div class="class-day">${escapeHTML(item.day)}</div>

            <h3>${escapeHTML(item.name)}</h3>

            <p><i class="fa-solid fa-user"></i> ${escapeHTML(item.instructor || "No instructor")}</p>

            <p>
                <i class="fa-regular fa-clock"></i>
                ${escapeHTML(formatTime(item.start))} - ${escapeHTML(formatTime(item.end))}
            </p>

            <p><i class="fa-solid fa-location-dot"></i> ${escapeHTML(item.room || "No room assigned")}</p>

            <div class="task-actions" style="margin-top:14px">
                <button class="icon-btn" onclick="editClass('${item.id}')" aria-label="Edit class">
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button class="icon-btn delete" onclick="deleteClass('${item.id}')" aria-label="Delete class">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        </div>
    `).join("");
}

document.getElementById("classForm").addEventListener("submit", event => {
    event.preventDefault();

    const id = document.getElementById("classId").value;
    const start = document.getElementById("classStart").value;
    const end = document.getElementById("classEnd").value;

    if (end <= start) {
        showToast("End time must be later than start time.");
        return;
    }

    const data = {
        id: id || makeId(),
        name: document.getElementById("className").value.trim(),
        instructor: document.getElementById("classInstructor").value.trim(),
        day: document.getElementById("classDay").value,
        start,
        end,
        room: document.getElementById("classRoom").value.trim()
    };

    if (id) {
        classes = classes.map(item => item.id === id ? data : item);
        showToast("Class updated!");
    } else {
        classes.push(data);
        showToast("Class added!");
    }

    saveData(STORAGE.classes, classes);

    event.target.reset();
    document.getElementById("classId").value = "";

    closeModal("classModal");

    renderClasses();
    renderDashboard();
});

function editClass(id) {
    const item = classes.find(item => item.id === id);

    if (!item) return;

    document.getElementById("classId").value = item.id;
    document.getElementById("className").value = item.name;
    document.getElementById("classInstructor").value = item.instructor;
    document.getElementById("classDay").value = item.day;
    document.getElementById("classStart").value = item.start;
    document.getElementById("classEnd").value = item.end;
    document.getElementById("classRoom").value = item.room;

    document.getElementById("classModalTitle").textContent = "Edit Class";

    openModal("classModal");
}

function deleteClass(id) {
    if (!confirm("Delete this class schedule?")) return;

    classes = classes.filter(item => item.id !== id);

    saveData(STORAGE.classes, classes);

    renderClasses();
    renderDashboard();

    showToast("Class deleted.");
}

// ========================================
// GRADE CALCULATOR
// ========================================

function renderGrades() {
    const container = document.getElementById("gradeList");

    const total = grades.reduce((sum, item) => {
        return sum + Number(item.score);
    }, 0);

    const average = grades.length ? total / grades.length : 0;

    document.getElementById("averageGrade").textContent =
        average.toFixed(1) + "%";

    document.getElementById("gradeCount").textContent =
        grades.length + (grades.length === 1 ? " recorded grade" : " recorded grades");

    const circle = document.querySelector(".grade-circle");

    const angle = Math.min(average, 100) * 3.6;

    circle.style.background =
        `conic-gradient(var(--cyan) ${angle}deg, rgba(255,255,255,.15) ${angle}deg)`;

    if (!grades.length) {
        container.innerHTML = emptyState(
            "fa-chart-column",
            "No grades recorded yet."
        );
        return;
    }

    container.innerHTML = grades.map(item => `
        <div class="grade-row">
            <strong>${escapeHTML(item.subject)}</strong>
            <span class="grade-score">${Number(item.score).toFixed(1)}%</span>

            <button class="icon-btn delete" onclick="deleteGrade('${item.id}')" aria-label="Delete grade">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `).join("");
}

document.getElementById("gradeForm").addEventListener("submit", event => {
    event.preventDefault();

    const subject = document.getElementById("gradeSubject").value.trim();
    const score = Number(document.getElementById("gradeScore").value);

    if (!subject || !Number.isFinite(score) || score < 0 || score > 100) {
        showToast("Enter a valid subject and score from 0 to 100.");
        return;
    }

    grades.push({
        id: makeId(),
        subject,
        score
    });

    saveData(STORAGE.grades, grades);

    event.target.reset();
    closeModal("gradeModal");

    renderGrades();

    showToast("Grade saved successfully!");
});

function deleteGrade(id) {
    if (!confirm("Delete this grade?")) return;

    grades = grades.filter(item => item.id !== id);

    saveData(STORAGE.grades, grades);

    renderGrades();

    showToast("Grade deleted.");
}

// ========================================
// NOTES
// ========================================

function renderNotes() {
    const container = document.getElementById("notesList");
    const search = document.getElementById("noteSearch").value.toLowerCase();

    const filtered = notes.filter(note =>
        note.title.toLowerCase().includes(search) ||
        note.content.toLowerCase().includes(search)
    );

    if (!filtered.length) {
        container.innerHTML = emptyState(
            "fa-note-sticky",
            "No matching notes found."
        );
        return;
    }

    container.innerHTML = filtered.map(note => `
        <div class="note-card">
            <h3>${escapeHTML(note.title)}</h3>
            <p>${escapeHTML(note.content)}</p>

            <div class="note-footer">
                <small>${escapeHTML(note.date)}</small>

                <div class="task-actions">
                    <button class="icon-btn" onclick="editNote('${note.id}')" aria-label="Edit note">
                        <i class="fa-solid fa-pen"></i>
                    </button>

                    <button class="icon-btn delete" onclick="deleteNote('${note.id}')" aria-label="Delete note">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

document.getElementById("noteSearch").addEventListener("input", renderNotes);

document.getElementById("noteForm").addEventListener("submit", event => {
    event.preventDefault();

    const id = document.getElementById("noteId").value;

    const data = {
        id: id || makeId(),
        title: document.getElementById("noteTitle").value.trim(),
        content: document.getElementById("noteContent").value.trim(),
        date: new Date().toLocaleDateString()
    };

    if (id) {
        notes = notes.map(note => note.id === id ? data : note);
        showToast("Note updated!");
    } else {
        notes.unshift(data);
        showToast("Note created!");
    }

    saveData(STORAGE.notes, notes);

    event.target.reset();
    document.getElementById("noteId").value = "";

    closeModal("noteModal");

    renderNotes();
    renderDashboard();
});

function editNote(id) {
    const note = notes.find(item => item.id === id);

    if (!note) return;

    document.getElementById("noteId").value = note.id;
    document.getElementById("noteTitle").value = note.title;
    document.getElementById("noteContent").value = note.content;

    document.getElementById("noteModalTitle").textContent = "Edit Note";

    openModal("noteModal");
}

function deleteNote(id) {
    if (!confirm("Delete this note?")) return;

    notes = notes.filter(note => note.id !== id);

    saveData(STORAGE.notes, notes);

    renderNotes();
    renderDashboard();

    showToast("Note deleted.");
}

// ========================================
// AI ASSISTANT
// ========================================

function addMessage(message, type) {
    const container = document.getElementById("chatMessages");

    const row = document.createElement("div");
    row.className = "message " +
        (type === "user" ? "user-message" : "bot-message");

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.innerHTML = type === "user"
        ? '<i class="fa-solid fa-user"></i>'
        : '<i class="fa-solid fa-robot"></i>';

    const bubble = document.createElement("div");
    bubble.className = "message-bubble";
    bubble.textContent = message;

    row.appendChild(avatar);
    row.appendChild(bubble);

    container.appendChild(row);
    container.scrollTop = container.scrollHeight;

    return bubble;
}

function demoAI(question) {
    const q = question.toLowerCase();

    if (q.includes("html")) {
        return `HTML stands for HyperText Markup Language.

It is the standard language used to structure web pages.

Five common HTML elements:
1. <h1> - heading
2. <p> - paragraph
3. <a> - link
4. <img> - image
5. <button> - clickable button

Example:
<h1>Hello World!</h1>
<p>Welcome to my website.</p>

Remember: HTML provides the structure of a website.`;
    }

    if (q.includes("css")) {
        return `CSS stands for Cascading Style Sheets.

It is used to design and style web pages.

Five common CSS properties:
1. color - changes text color
2. background - changes background
3. font-size - changes text size
4. margin - adds outside spacing
5. padding - adds inside spacing

Example:
h1 {
    color: blue;
    font-size: 30px;
}

CSS makes websites attractive and organized.`;
    }

    if (q.includes("javascript") || q.includes("programming")) {
        return `JavaScript is a programming language used to make websites interactive.

Five important JavaScript concepts:

1. Variables - store information.
2. Functions - reusable blocks of code.
3. Conditions - make decisions.
4. Loops - repeat instructions.
5. Arrays - store multiple values.

Example:

let name = "Student";

function greet() {
    return "Hello " + name;
}

console.log(greet());

Practice each concept using small programs.`;
    }

    if (q.includes("study tip") || q.includes("studying")) {
        return `Here are five effective study tips:

1. Create a daily study schedule.
2. Break large lessons into smaller topics.
3. Take short breaks between study sessions.
4. Practice answering questions.
5. Review your notes regularly.

Bonus tip: Put your phone away when you need to focus.

Consistency is more important than studying for many hours at once!`;
    }

    if (q.includes("reviewer") || q.includes("water cycle")) {
        return `WATER CYCLE - QUICK REVIEWER

The water cycle is the continuous movement of water between the Earth's surface and atmosphere.

Four important stages:

1. Evaporation - heat turns water into vapor.
2. Condensation - water vapor cools and forms clouds.
3. Precipitation - water falls as rain, snow, or hail.
4. Collection - water gathers in rivers, lakes, and oceans.

Remember:
Evaporation → Condensation → Precipitation → Collection

Practice question:
What happens during evaporation?

Answer: Liquid water changes into water vapor due to heat.`;
    }

    if (q.includes("object-oriented") || q.includes("oop")) {
        return `OBJECT-ORIENTED PROGRAMMING (OOP)

OOP is a programming approach based on objects and classes.

Four major principles:

1. Encapsulation - keeps data and methods together.
2. Inheritance - allows a class to reuse another class's features.
3. Polymorphism - allows methods to behave differently.
4. Abstraction - hides unnecessary implementation details.

Example:
A Student class may contain:
- name
- studentNumber
- study()
- submitAssignment()

OOP helps organize large programs and makes code reusable.`;
    }

    if (q.includes("plan") || q.includes("schedule")) {
        return `SAMPLE WEEKLY STUDY PLAN

Monday:
- Review programming lessons.
- Complete one coding exercise.

Tuesday:
- Read database concepts.
- Practice SQL examples.

Wednesday:
- Review networking.
- Make short notes.

Thursday:
- Work on school projects.
- Review difficult topics.

Friday:
- Complete assignments.
- Check upcoming deadlines.

Saturday:
- Review all lessons.
- Practice quizzes.

Sunday:
- Rest and prepare for the next week.

Adjust the schedule based on your actual class hours and deadlines.`;
    }

    if (q.includes("hello") || q.includes("hi")) {
        return "Hello! Welcome to StudentHub. I can help explain lessons, create reviewers, suggest study strategies, and make study plans. What would you like to learn?";
    }

    return `Thanks for your question!

I'm currently running in StudentHub Demo AI mode.

I can help with:
- HTML, CSS, and JavaScript
- Programming concepts
- Study tips
- Lesson reviewers
- Academic planning
- Explaining difficult topics

Try asking: "Explain HTML in simple terms" or "Give me five study tips."

For more advanced answers, connect the optional live AI service in the desktop version.`;
}

async function sendAIMessage(question) {
    const cleaned = question.trim();

    if (!cleaned) return;

    addMessage(cleaned, "user");

    const input = document.getElementById("aiInput");
    const sendButton = document.getElementById("sendAI");

    input.value = "";
    sendButton.disabled = true;

    const loadingBubble = addMessage("Thinking...", "bot");

    try {
        let result = null;

        // Live AI is available only in the Electron desktop version.
        if (window.studentHub && typeof window.studentHub.askAI === "function") {
            result = await window.studentHub.askAI([
                {
                    role: "user",
                    content: cleaned
                }
            ]);
        }

        if (result && result.ok) {
            loadingBubble.textContent = result.answer;
        } else {
            loadingBubble.textContent = demoAI(cleaned);
        }

    } catch (error) {
        loadingBubble.textContent = demoAI(cleaned);
    }

    sendButton.disabled = false;
    input.focus();

    const chat = document.getElementById("chatMessages");
    chat.scrollTop = chat.scrollHeight;
}

document.getElementById("sendAI").addEventListener("click", () => {
    sendAIMessage(document.getElementById("aiInput").value);
});

document.getElementById("aiInput").addEventListener("keydown", event => {
    if (event.key === "Enter") {
        sendAIMessage(event.target.value);
    }
});

document.querySelectorAll(".suggestion").forEach(button => {
    button.addEventListener("click", () => {
        sendAIMessage(button.dataset.question);
    });
});

function clearChat() {
    if (!confirm("Clear the conversation?")) return;

    document.getElementById("chatMessages").innerHTML = "";

    addMessage(
        "Hello! I'm your StudentHub AI Assistant. What would you like to learn today?",
        "bot"
    );
}

// ========================================
// SPONSORED SECTION
// ========================================

function showAdInfo(name) {
    alert(
        name +
        "\n\nThis is a sample advertisement for demonstration purposes. " +
        "You can replace it with an authorized advertiser's information."
    );
}

// ========================================
// INITIALIZE APP
// ========================================

function initializeApp() {
    renderDashboard();
    renderTasks();
    renderClasses();
    renderGrades();
    renderNotes();

    showPage("dashboard");
}

initializeApp();


const studentHubChatHistory = [];

function displayAIMessage(role, message) {
  const chatMessages = document.getElementById("chatMessages");
  if (!chatMessages) return;

  const messageElement = document.createElement("div");
  messageElement.className =
    role === "user" ? "user-message" : "ai-message";

  const content = document.createElement("div");
  content.textContent = message;

  messageElement.appendChild(content);
  chatMessages.appendChild(messageElement);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  return messageElement;
}

async function sendStudentHubAI() {
  const input = document.getElementById("aiInput");
  const sendButton = document.getElementById("sendAI");

  if (!input || !sendButton) return;

  const question = input.value.trim();
  if (!question) return;

  if (!window.studentHub?.askAI) {
    displayAIMessage("assistant", "Hindi available ang AI connection. Pakisuri ang Electron preload setup.");
    return;
  }

  input.value = "";
  input.disabled = true;
  sendButton.disabled = true;

  displayAIMessage("user", question);

  studentHubChatHistory.push({
    role: "user",
    content: question
  });

  const loadingMessage = displayAIMessage("assistant", "Thinking...");

  try {
    const result = await window.studentHub.askAI(
      studentHubChatHistory
    );

    loadingMessage?.remove();

    if (!result.ok) {
      displayAIMessage("assistant", result.message);
      studentHubChatHistory.pop();
      return;
    }

    studentHubChatHistory.push({
      role: "assistant",
      content: result.answer
    });

    displayAIMessage("assistant", result.answer);

  } catch (error) {
    loadingMessage?.remove();
    displayAIMessage(
      "assistant",
      "May problema sa AI connection. Pakisubukan ulit."
    );
    studentHubChatHistory.pop();

  } finally {
    input.disabled = false;
    sendButton.disabled = false;
    input.focus();
  }
}

document.getElementById("sendAI")?.addEventListener(
  "click",
  sendStudentHubAI
);

document.getElementById("aiInput")?.addEventListener(
  "keydown",
  (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendStudentHubAI();
    }
  }
);

document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById("aiInput");
    if (!input) return;

    input.value =
      button.dataset.question ||
      button.textContent.trim();

    sendStudentHubAI();
  });
});
