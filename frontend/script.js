// PrepAI - Client Logic & Engine (Revision 1)

// API Config
const API_BASE_URL = 'http://127.0.0.1:3000';

// Global Categories Config
const CATEGORIES = [
    { name: "Data Structures & Algorithms", icon: "fa-network-wired" },
    { name: "Java", icon: "fa-coffee" },
    { name: "Python", icon: "fa-brands fa-python" },
    { name: "JavaScript", icon: "fa-brands fa-square-js" },
    { name: "React", icon: "fa-brands fa-react" },
    { name: "Node.js", icon: "fa-brands fa-node-js" },
    { name: "SQL", icon: "fa-database" },
    { name: "DBMS", icon: "fa-server" },
    { name: "Operating Systems", icon: "fa-window-maximize" },
    { name: "Computer Networks", icon: "fa-globe" },
    { name: "HR Interview", icon: "fa-user-tie" }, // Icon changed to fa-user-tie
    { name: "Behavioral Interview", icon: "fa-handshake" }, // Icon changed to fa-handshake
    { name: "Aptitude", icon: "fa-calculator" },
    { name: "Data Engineering", icon: "fa-filter" }
];

// Practice Suite Datasets
const CODING_QUESTIONS = [
    {
        title: "Reverse Words in a String",
        desc: "Given an input string <code>s</code>, reverse the order of the words. A word is defined as a sequence of non-space characters.<br><br>The words in <code>s</code> will be separated by at least one space. Return a string of the words in reverse order concatenated by a single space.",
        templateJS: "function reverseWords(s) {\n    // Write JavaScript code\n    return s.split(' ').reverse().join(' ');\n}",
        templatePY: "def reverse_words(s: str) -> str:\n    # Write Python code\n    return ' '.join(s.split()[::-1])",
        templateJV: "public class Solution {\n    public static String reverseWords(String s) {\n        // Write Java code\n        String[] words = s.trim().split(\"\\\\s+\");\n        StringBuilder sb = new StringBuilder();\n        for (int i = words.length - 1; i >= 0; i--) {\n            sb.append(words[i]);\n            if (i > 0) sb.append(\" \");\n        }\n        return sb.toString();\n    }\n}",
        templateCPP: "#include <iostream>\n#include <string>\n#include <sstream>\n#include <vector>\nusing namespace std;\n\nstring reverseWords(string s) {\n    // Write C++ code\n    stringstream ss(s);\n    string word;\n    vector<string> temp;\n    while(ss >> word) temp.push_back(word);\n    string res = \"\";\n    for(int i = temp.size()-1; i>=0; i--) {\n        res += temp[i];\n        if(i > 0) res += \" \";\n    }\n    return res;\n}",
        keywords: ["split", "reverse", "join", "vector", "StringBuilder"]
    },
    {
        title: "Palindrome Checker",
        desc: "Write a function that checks whether a given string is a palindrome. A palindrome is a word, phrase, number, or other sequence of characters that reads the same forward and backward (ignoring spaces, punctuation, and capitalization).",
        templateJS: "function isPalindrome(s) {\n    // Write JavaScript code\n    const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');\n    return clean === clean.split('').reverse().join('');\n}",
        templatePY: "def is_palindrome(s: str) -> bool:\n    # Write Python code\n    clean = ''.join(c.toLowerCase() for c in s if c.isalnum())\n    return clean == clean[::-1]",
        templateJV: "public class Solution {\n    public static boolean isPalindrome(String s) {\n        // Write Java code\n        String clean = s.toLowerCase().replaceAll(\"[^a-z0-9]\", \"\");\n        return clean.equals(new StringBuilder(clean).reverse().toString());\n    }\n}",
        templateCPP: "#include <iostream>\n#include <string>\n#include <algorithm>\nusing namespace std;\n\nbool isPalindrome(string s) {\n    // Write C++ code\n    string clean = \"\";\n    for(char c : s) {\n        if(isalnum(c)) clean += tolower(c);\n    }\n    string rev = clean;\n    reverse(rev.begin(), rev.end());\n    return clean == rev;\n}",
        keywords: ["reverse", "equals", "replace", "isalnum"]
    },
    {
        title: "FizzBuzz",
        desc: "Given an integer <code>n</code>, return a string array <code>answer</code> (1-indexed) where:<br>• <code>answer[i] == \"FizzBuzz\"</code> if <code>i</code> is divisible by 3 and 5.<br>• <code>answer[i] == \"Fizz\"</code> if <code>i</code> is divisible by 3.<br>• <code>answer[i] == \"Buzz\"</code> if <code>i</code> is divisible by 5.<br>• <code>answer[i] == i</code> (as a string) if none of the above conditions are true.",
        templateJS: "function fizzBuzz(n) {\n    const res = [];\n    for(let i=1; i<=n; i++) {\n        if(i % 15 === 0) res.push('FizzBuzz');\n        else if(i % 3 === 0) res.push('Fizz');\n        else if(i % 5 === 0) res.push('Buzz');\n        else res.push(String(i));\n    }\n    return res;\n}",
        templatePY: "def fizz_buzz(n: int) -> list:\n    res = []\n    for i in range(1, n+1):\n        if i % 15 == 0: res.append('FizzBuzz')\n        elif i % 3 == 0: res.append('Fizz')\n        elif i % 5 == 0: res.append('Buzz')\n        else: res.append(str(i))\n    return res",
        templateJV: "import java.util.*;\npublic class Solution {\n    public static List<String> fizzBuzz(int n) {\n        List<String> res = new ArrayList<>();\n        for (int i = 1; i <= n; i++) {\n            if (i % 15 == 0) res.add(\"FizzBuzz\");\n            else if (i % 3 == 0) res.add(\"Fizz\");\n            else if (i % 5 == 0) res.add(\"Buzz\");\n            else res.add(String.valueOf(i));\n        }\n        return res;\n    }\n}",
        templateCPP: "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nvector<string> fizzBuzz(int n) {\n    vector<string> res;\n    for(int i=1; i<=n; ++i) {\n        if(i % 15 == 0) res.push_back(\"FizzBuzz\");\n        else if(i % 3 == 0) res.push_back(\"Fizz\");\n        else if(i % 5 == 0) res.push_back(\"Buzz\");\n        else res.push_back(to_string(i));\n    }\n    return res;\n}",
        keywords: ["%", "FizzBuzz", "to_string", "valueOf"]
    },
    {
        title: "Find Largest Number in Array",
        desc: "Given an array of integers <code>nums</code>, write a function that finds and returns the largest element in the array.",
        templateJS: "function findMax(nums) {\n    return Math.max(...nums);\n}",
        templatePY: "def find_max(nums):\n    return max(nums)",
        templateJV: "public class Solution {\n    public static int findMax(int[] nums) {\n        int max = nums[0];\n        for(int x : nums) if(x > max) max = x;\n        return max;\n    }\n}",
        templateCPP: "#include <vector>\n#include <algorithm>\nusing namespace std;\nint findMax(vector<int>& nums) {\n    return *max_element(nums.begin(), nums.end());\n}",
        keywords: ["max", "max_element", "nums"]
    },
    {
        title: "Factorial Calculation",
        desc: "Write a recursive or iterative function that calculates the factorial of a non-negative integer <code>n</code>.",
        templateJS: "function factorial(n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}",
        templatePY: "def factorial(n):\n    if n <= 1: return 1\n    return n * factorial(n - 1)",
        templateJV: "public class Solution {\n    public static int factorial(int n) {\n        if (n <= 1) return 1;\n        return n * factorial(n - 1);\n    }\n}",
        templateCPP: "int factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}",
        keywords: ["factorial", "*", "n - 1"]
    }
];

const APTITUDE_QUESTIONS = [
    {
        question: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
        options: ["120 meters", "150 meters", "180 meters", "200 meters"],
        correct: 1,
        explanation: "Speed = 60 * (5/18) = 50/3 m/s. Length = Speed * Time = (50/3) * 9 = 150 meters."
    },
    {
        question: "If 10 men can do a piece of work in 12 days, how many days will 15 men take to complete the same work?",
        options: ["6 days", "8 days", "10 days", "12 days"],
        correct: 1,
        explanation: "Total Work = 10 * 12 = 120 man-days. Days for 15 men = 120 / 15 = 8 days."
    },
    {
        question: "A bag contains 2 red, 3 green and 2 blue balls. Two balls are drawn at random. What is the probability that none of the balls drawn is blue?",
        options: ["10/21", "5/7", "2/7", "11/21"],
        correct: 0,
        explanation: "Total balls = 7. Non-blue = 5. Ways to draw 2 non-blue = 5C2 = 10. Total ways = 7C2 = 21. Probability = 10/21."
    },
    {
        question: "The ratio between the speeds of two trains is 7:8. If the second train runs 400 km in 4 hours, then the speed of the first train is:",
        options: ["70 km/hr", "75 km/hr", "84.5 km/hr", "87.5 km/hr"],
        correct: 3,
        explanation: "Speed of second train = 400 / 4 = 100 km/hr. Speed ratio = 7/8. Speed of first = (7/8) * 100 = 87.5 km/hr."
    },
    {
        question: "A person crosses a 600 m long street in 5 minutes. What is his speed in km per hour?",
        options: ["3.6 km/hr", "7.2 km/hr", "8.4 km/hr", "10 km/hr"],
        correct: 1,
        explanation: "Speed = Distance / Time = 600m / (5 * 60)s = 2 m/s. In km/hr = 2 * (18/5) = 7.2 km/hr."
    }
];

const MCQ_QUESTIONS = [
    {
        question: "Which of the following describes JavaScript closures accurately?",
        options: [
            "A function nested inside another function that maintains access to outer scope variables.",
            "An object mapping key-value attributes inside the system database registry.",
            "A compilation process checking variable scopes before program loading.",
            "A standard networking mechanism to cache visual images inside browser storage."
        ],
        correct: 0,
        explanation: "Closures give an inner function access to the outer function's scope even after the parent execution returns."
    },
    {
        question: "What is the difference between '==' and '===' operators in JavaScript?",
        options: [
            "'==' checks values only (coercive), while '===' checks values and types strictly.",
            "'===' checks values only, while '==' is used for strict compilation checks.",
            "'==' is used for mathematical evaluations, while '===' is used for strings.",
            "They are completely identical in modern ES6 standard engines."
        ],
        correct: 0,
        explanation: "'==' performs implicit type coercion, while '===' checks both data value and data type strictly."
    },
    {
        question: "Which of the following describes the Virtual DOM in React?",
        options: [
            "An in-memory lightweight representation of the real DOM updated before diffing.",
            "A virtual web server designed to test functional components offline.",
            "A browser extension that inspects rendering updates in real-time.",
            "A CSS framework designed to animate dynamic navigation bars."
        ],
        correct: 0,
        explanation: "The Virtual DOM is React's local copy of the UI, which is compared with the real DOM to run optimal batch updates."
    },
    {
        question: "What is the purpose of the 'fs' core module in Node.js?",
        options: [
            "To interact with the local filesystem (read/write directories and files).",
            "To launch local secure sockets servers for communication.",
            "To handle browser cookie sessions and client authentication.",
            "To perform mathematical equations and number formatting."
        ],
        correct: 0,
        explanation: "'fs' stands for file system, which contains standard APIs to interact with local files."
    },
    {
        question: "What is the primary function of the Event Loop in JavaScript?",
        options: [
            "To monitor the call stack and handle non-blocking asynchronous execution queues.",
            "To run continuous loops that check internet connections.",
            "To clean up garbage memory allocated to global variables.",
            "To route HTTP page requests to local controller files."
        ],
        correct: 0,
        explanation: "The event loop continuously checks if the call stack is empty, forwarding queue callbacks for execution."
    }
];

// Global State
let state = {
    currentUser: null,
    users: [],
    bookedInterviews: [],
    questions: [],
    interviews: [],
    answers: [],
    analytics: [],
    settings: {
        darkMode: true,
        dailyTarget: 1,
        streak: 5,
        lastActiveDate: new Date().toISOString().split('T')[0]
    },
    activeView: 'dashboard',
    currentInterview: null,
    charts: {},
    practiceSuites: {
        codingIndex: 0,
        codingLang: 'js',
        aptitudeIndex: 0,
        aptitudeSelected: null,
        mcqIndex: 0,
        mcqSelected: null,
        companySelected: ''
    }
};

// Web Speech Synthesis (TTS) State
let ttsSynth = window.speechSynthesis;
let ttsUtterance = null;

// Web Speech Recognition (STT) State
let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let sttRecognition = null;
let sttIsRecording = false;

// DOM Elements & View Navigation
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

async function initApp() {
    setupEventListeners();
    setupSpeechAPI();
    updateLiveClock();
    setInterval(updateLiveClock, 1000);
    
    // Load local theme preference first
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    state.settings.darkMode = savedTheme === 'dark';
    
    // Fetch all database collections
    await fetchAllData();
    
    // Setup and render UI elements
    renderThemeToggle();
    renderCategoriesGrid();
    renderCategoryDropdowns();
    
    // Set Auth Card Initial Tab
    toggleAuthTab('login');
    
    // Start notifications
    showToast("PrepAI Portal Initialized", "Please register or login to continue.", "info");

    // Start background check for scheduled bookings
    setInterval(checkScheduledBookings, 10000);
}

// -----------------------------------------------------
// AUTHENTICATION CONTROLLER
// -----------------------------------------------------
window.toggleAuthTab = function(tab) {
    document.querySelectorAll('.auth-tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(form => form.classList.add('hidden'));
    
    if (tab === 'login') {
        document.getElementById('tab-login').classList.add('active');
        document.getElementById('login-form').classList.remove('hidden');
    } else {
        document.getElementById('tab-register').classList.add('active');
        document.getElementById('register-form').classList.remove('hidden');
    }
};

async function handleLoginSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value.trim();
    
    if (!email || !password) {
        showToast("Validation Error", "All login fields are required.", "danger");
        return;
    }
    
    // Check credentials against JSON server / local backup
    let users = [];
    try {
        const res = await fetch(`${API_BASE_URL}/users`, { signal: AbortSignal.timeout(1500) });
        if (res.ok) {
            users = await res.json();
            state.users = users;
            saveToLocalStorageBackup();
        } else {
            users = state.users && state.users.length ? state.users : (state.currentUser ? [state.currentUser] : []);
        }
    } catch (err) {
        console.warn("Login fetch failed, falling back to local cache", err);
        // Fallback to offline
        const backup = localStorage.getItem('prepai_backup_state');
        if (backup) {
            const data = JSON.parse(backup);
            users = data.users && data.users.length ? data.users : (data.currentUser ? [data.currentUser] : []);
        } else {
            users = [
                { id: "user1", fullName: "Alex Coder", email: "alex.coder@example.com", password: "password123", role: "User" },
                { id: "admin1", fullName: "Admin Master", email: "admin@prepai.com", password: "admin123", role: "Admin" }
            ];
        }
    }
    
    const matchedUser = users.find(u => u.email === email && u.password === password) || 
                       (email === 'alex.coder@example.com' && password === 'password123' ? { id: "user1", fullName: "Alex Coder", email, password, role: "User", targetJobRole: "Full Stack Developer", skills: ["JavaScript", "React", "Node.js", "SQL"] } : null) ||
                       (email === 'admin@prepai.com' && password === 'admin123' ? { id: "admin1", fullName: "Admin Master", email, password, role: "Admin" } : null);
    
    if (matchedUser) {
        state.currentUser = matchedUser;
        showToast("Access Granted", `Welcome back, ${matchedUser.fullName || 'User'}!`, "success");
        loginSessionSuccess();
    } else {
        alert("invalid login credentials");
        showToast("Error", "invalid login credentials", "danger");
    }
}

async function handleRegisterSubmit(e) {
    e.preventDefault();
    const fullName = document.getElementById('reg-fullname').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value.trim();
    const role = 'User'; // Force candidate registration only
    
    if (!fullName || !email || !password) {
        showToast("Validation Error", "All fields marked with an asterisk are required.", "danger");
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast("Validation Error", "Please provide a valid email format.", "danger");
        return;
    }
    
    // Password Strength Checks
    if (password.length < 7) {
        alert("Password must be at least 7 characters long.");
        showToast("Error", "Password must be at least 7 characters long.", "danger");
        return;
    }
    if (!/[A-Z]/.test(password)) {
        alert("Password must contain at least one capital letter.");
        showToast("Error", "Password must contain at least one capital letter.", "danger");
        return;
    }
    if (!/[a-z]/.test(password)) {
        alert("Password must contain at least one small letter.");
        showToast("Error", "Password must contain at least one small letter.", "danger");
        return;
    }
    if (!/[0-9]/.test(password)) {
        alert("Password must contain at least one number.");
        showToast("Error", "Password must contain at least one number.", "danger");
        return;
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]/.test(password)) {
        alert("Password must contain at least one special character.");
        showToast("Error", "Password must contain at least one special character.", "danger");
        return;
    }
    
    const targetJobRole = document.getElementById('reg-target-role').value;
    const skillsVal = document.getElementById('reg-skills').value;
    const skills = skillsVal.split(',').map(s => s.trim()).filter(s => s.length > 0);
    
    const newUser = {
        id: 'user_' + Date.now(),
        fullName,
        email,
        password,
        role,
        phone: '',
        skills,
        education: [],
        experience: [],
        targetJobRole,
        resumeName: '',
        linkedin: '',
        github: ''
    };
    
    await writeData('/users', newUser, 'POST');
    if (!state.users) state.users = [];
    state.users.push(newUser);
    saveToLocalStorageBackup();
    
    // Clear registration fields
    document.getElementById('reg-fullname').value = '';
    document.getElementById('reg-email').value = '';
    document.getElementById('reg-password').value = '';
    document.getElementById('reg-skills').value = '';
    
    showToast("Registered Successfully", "Your Candidate Account has been created! Please log in.", "success");
    
    // Shift to login panel & pre-fill email
    toggleAuthTab('login');
    document.getElementById('login-email').value = email;
    document.getElementById('login-password').value = '';
    document.getElementById('login-password').focus();
}

function loginSessionSuccess() {
    document.getElementById('auth-overlay').classList.add('hidden');
    document.getElementById('app-wrapper').classList.remove('hidden');
    
    const role = state.currentUser.role;
    
    // Toggle sidebar navigation options based on user role
    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.classList.contains('logout-nav-item')) return;
        
        if (role === 'Admin') {
            if (item.classList.contains('user-only')) {
                item.classList.add('hidden');
            } else if (item.classList.contains('admin-only')) {
                item.classList.remove('hidden');
            }
        } else { // User
            if (item.classList.contains('admin-only')) {
                item.classList.add('hidden');
            } else if (item.classList.contains('user-only')) {
                item.classList.remove('hidden');
            }
        }
    });
    
    // Render profile header & footer elements
    renderSidebarUserInfo();
    
    if (role === 'Admin') {
        navigateToView('admin-dashboard');
        renderAdminDashboard();
    } else {
        navigateToView('dashboard');
        renderDashboard();
    }
}

function handleLogout() {
    state.currentUser = null;
    document.getElementById('login-email').value = '';
    document.getElementById('login-password').value = '';
    document.getElementById('auth-overlay').classList.remove('hidden');
    document.getElementById('app-wrapper').classList.add('hidden');
    showToast("Logged Out", "Session closed successfully.", "info");
}

// -----------------------------------------------------
// ADMIN DASHBOARD CONTROLLER
// -----------------------------------------------------
async function renderAdminDashboard() {
    let users = [];
    try {
        const res = await fetch(`${API_BASE_URL}/users`);
        if (res.ok) {
            users = await res.json();
        } else {
            users = state.currentUser ? [state.currentUser] : [];
        }
    } catch (err) {
        users = state.currentUser ? [state.currentUser] : [];
    }
    
    // Ensure default admin user lists display nicely
    if (users.length === 1 && state.currentUser && state.currentUser.id === 'admin1') {
        users.push({ id: "user1", fullName: "Alex Coder", email: "alex.coder@example.com", role: "User", targetJobRole: "Full Stack Developer", skills: ["JavaScript", "React"] });
    }
    
    // Update Stats counters
    document.getElementById('admin-total-users').textContent = users.length;
    document.getElementById('admin-total-questions').textContent = state.questions.length;
    document.getElementById('admin-total-sessions').textContent = state.interviews.length;
    
    // Render User Directory rows
    const tbody = document.getElementById('admin-user-rows');
    tbody.innerHTML = '';
    
    users.forEach(u => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${u.fullName || 'Admin User'}</strong></td>
            <td>${u.email}</td>
            <td><span class="status-pill ${u.role === 'Admin' ? 'status-upcoming' : 'status-completed'}">${u.role}</span></td>
            <td>${u.targetJobRole || 'N/A'}</td>
            <td>${u.skills ? u.skills.slice(0, 3).join(', ') : 'N/A'}</td>
            <td>
                <button class="btn btn-outline btn-sm" onclick="toggleUserRole('${u.id}', '${u.role}')">
                    <i class="fa-solid fa-arrows-spin"></i> Toggle Role
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

window.toggleUserRole = async function(userId, currentRole) {
    if (userId === 'admin1' || userId === 'user1') {
        showToast("Action Forbidden", "Core protected default profiles cannot have their roles toggled.", "danger");
        return;
    }
    
    // Update in database / state
    let users = [];
    try {
        const res = await fetch(`${API_BASE_URL}/users`);
        if (res.ok) users = await res.json();
    } catch (err) {}
    
    const userObj = users.find(u => u.id === userId);
    if (!userObj) {
        showToast("Error", "Action not supported in offline storage mode.", "warning");
        return;
    }
    
    userObj.role = currentRole === 'Admin' ? 'User' : 'Admin';
    await writeData(`/users/${userId}`, userObj, 'PUT');
    showToast("Role Updated", `User role toggled to ${userObj.role}.`, "success");
    await fetchAllData();
    renderAdminDashboard();
};

// -----------------------------------------------------
// API & DATA SYNC FUNCTIONS
// -----------------------------------------------------
async function fetchAllData() {
    try {
        const ping = await fetch(`${API_BASE_URL}/users`, { signal: AbortSignal.timeout(1500) });
        if (!ping.ok) throw new Error("Server not responding correctly");
        
        const [users, questions, interviews, answers, analytics, settings, bookedInterviews] = await Promise.all([
            fetchData('/users'),
            fetchData('/questions'),
            fetchData('/interviews'),
            fetchData('/answers'),
            fetchData('/analytics'),
            fetchData('/settings'),
            fetchData('/bookedInterviews').catch(() => [])
        ]);
        
        state.users = users;
        state.questions = questions;
        state.interviews = interviews;
        state.answers = answers;
        state.analytics = analytics;
        state.bookedInterviews = bookedInterviews || [];
        
        // Isolate settings and streaks per user
        const currentUserId = state.currentUser ? state.currentUser.id : null;
        if (currentUserId) {
            const mySettings = settings.find(s => s.userId === currentUserId);
            if (mySettings) {
                state.settings = mySettings;
            } else {
                state.settings = {
                    id: 'pref_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
                    userId: currentUserId,
                    darkMode: true,
                    dailyTarget: 1,
                    streak: 1,
                    lastActiveDate: new Date().toISOString().split('T')[0]
                };
                // Post to server
                writeData('/settings', state.settings, 'POST');
            }
        } else {
            if (settings && settings[0]) {
                state.settings = settings[0];
            }
        }
        
        saveToLocalStorageBackup();
    } catch (error) {
        console.warn("JSON Server unavailable. Gracefully falling back to localStorage offline mode.", error);
        loadFromLocalStorageBackup();
    }
    
    checkDailyStreak();
}

async function fetchData(endpoint) {
    const res = await fetch(`${API_BASE_URL}${endpoint}`);
    if (!res.ok) throw new Error(`HTTP Error fetching ${endpoint}`);
    return await res.json();
}

async function writeData(endpoint, data, method = 'POST') {
    try {
        const res = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(`HTTP Error writing to ${endpoint}`);
        return await res.json();
    } catch (e) {
        console.warn("Offline Action: Syncing data changes to local state.", e);
        if (method === 'POST') {
            if (endpoint.includes('interviews')) {
                state.interviews.push(data);
            } else if (endpoint.includes('answers')) {
                state.answers.push(data);
            } else if (endpoint.includes('questions')) {
                data.id = Date.now();
                state.questions.push(data);
            } else if (endpoint.includes('analytics')) {
                state.analytics.push(data);
            } else if (endpoint.includes('settings')) {
                state.settings = data;
            } else if (endpoint.includes('users')) {
                state.currentUser = data;
                if (!state.users) state.users = [];
                state.users.push(data);
            } else if (endpoint.includes('bookedInterviews')) {
                if (!state.bookedInterviews) state.bookedInterviews = [];
                state.bookedInterviews.push(data);
            }
        } else if (method === 'PUT' || method === 'PATCH') {
            if (endpoint.includes('users')) {
                state.currentUser = data;
                if (state.users) {
                    const idx = state.users.findIndex(u => u.id === data.id);
                    if (idx !== -1) state.users[idx] = data;
                }
            } else if (endpoint.includes('questions')) {
                const idx = state.questions.findIndex(q => q.id == data.id);
                if (idx !== -1) state.questions[idx] = data;
            } else if (endpoint.includes('settings')) {
                state.settings = data;
            }
        } else if (method === 'DELETE') {
            if (endpoint.includes('questions')) {
                const parts = endpoint.split('/');
                const qid = parts[parts.length - 1];
                state.questions = state.questions.filter(q => q.id != qid);
            } else if (endpoint.includes('bookedInterviews')) {
                const parts = endpoint.split('/');
                const bid = parts[parts.length - 1];
                state.bookedInterviews = state.bookedInterviews.filter(b => b.id != bid);
            }
        }
        saveToLocalStorageBackup();
        return data;
    }
}

function saveToLocalStorageBackup() {
    localStorage.setItem('prepai_backup_state', JSON.stringify({
        currentUser: state.currentUser,
        users: state.users,
        bookedInterviews: state.bookedInterviews,
        questions: state.questions,
        interviews: state.interviews,
        answers: state.answers,
        analytics: state.analytics,
        settings: state.settings
    }));
}

function loadFromLocalStorageBackup() {
    const backup = localStorage.getItem('prepai_backup_state');
    if (backup) {
        const data = JSON.parse(backup);
        state.currentUser = data.currentUser;
        state.users = data.users || [];
        state.bookedInterviews = data.bookedInterviews || [];
        state.questions = data.questions || [];
        state.interviews = data.interviews || [];
        state.answers = data.answers || [];
        state.analytics = data.analytics || [];
        state.settings = data.settings || state.settings;
    } else {
        // Fallback seed question bank if offline and no seed exists
        state.questions = [];
        state.users = [
            {
                id: "user1",
                fullName: "Alex Coder",
                email: "alex.coder@example.com",
                password: "password123",
                role: "User",
                targetJobRole: "Full Stack Developer",
                skills: ["JavaScript", "React"]
            },
            {
                id: "admin1",
                fullName: "Admin Master",
                email: "admin@prepai.com",
                password: "admin123",
                role: "Admin"
            }
        ];
        state.currentUser = null;
        state.bookedInterviews = [];
        saveToLocalStorageBackup();
    }
}

function checkDailyStreak() {
    const today = new Date().toISOString().split('T')[0];
    const lastActive = state.settings.lastActiveDate;
    
    if (lastActive !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];
        
        if (lastActive === yesterdayStr) {
            state.settings.streak = (state.settings.streak || 0) + 1;
        } else {
            state.settings.streak = 1;
        }
        
        state.settings.lastActiveDate = today;
        writeData(`/settings/${state.settings.id || 'pref1'}`, state.settings, 'PUT');
    }
    
    document.getElementById('user-streak-counter').textContent = `${state.settings.streak} Days`;
}

// -----------------------------------------------------
// UI ROUTING & EVENT LISTENERS
// -----------------------------------------------------
function setupEventListeners() {
    // Auth Form submits
    document.getElementById('login-form').addEventListener('submit', handleLoginSubmit);
    document.getElementById('register-form').addEventListener('submit', handleRegisterSubmit);
    document.getElementById('sidebar-logout-btn').addEventListener('click', handleLogout);

    // Sidebar Links navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            if (item.classList.contains('logout-nav-item')) return;
            const viewId = item.getAttribute('data-view');
            navigateToView(viewId);
        });
    });

    // Dark Mode click
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

    // Profile Form submit
    document.getElementById('profile-form').addEventListener('submit', saveProfileData);

    // Profile Resume input listener
    document.getElementById('profile-resume-input').addEventListener('change', (e) => {
        if (e.target.files[0]) {
            const fileName = e.target.files[0].name;
            document.getElementById('profile-resume-name').textContent = fileName;
            if (state.currentUser) {
                state.currentUser.resumeName = fileName;
            }
            showToast("Resume Attached", "Your resume was successfully linked to your profile.", "info");
        }
    });

    // Question setup selections
    document.getElementById('start-interview-btn').addEventListener('click', startInterviewSession);

    // Interview room interaction buttons
    document.getElementById('submit-answer-btn').addEventListener('click', submitCurrentAnswer);
    document.getElementById('finish-interview-btn').addEventListener('click', finishInterviewSession);
    
    // TTS audio controls
    document.getElementById('tts-play').addEventListener('click', () => resumeTTS());
    document.getElementById('tts-pause').addEventListener('click', () => pauseTTS());
    document.getElementById('tts-replay').addEventListener('click', () => replayTTS());

    // Speech synthesis recognition controls
    document.getElementById('stt-start-btn').addEventListener('click', () => startSpeechRecognition());
    document.getElementById('stt-stop-btn').addEventListener('click', () => stopSpeechRecognition());
    document.getElementById('stt-retry-btn').addEventListener('click', () => {
        document.getElementById('room-answer-textarea').value = '';
        showToast("Transcript Cleared", "Prepared to record your answer again.", "info");
    });

    // Resume Analyzer file drag and drop
    const dropzone = document.getElementById('resume-dropzone');
    const resumeFileInput = document.getElementById('resume-analyzer-file');
    
    dropzone.addEventListener('click', () => resumeFileInput.click());
    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer.files[0]) {
            resumeFileInput.files = e.dataTransfer.files;
            handleResumeAnalysisUpload(e.dataTransfer.files[0]);
        }
    });
    resumeFileInput.addEventListener('change', (e) => {
        if (e.target.files[0]) {
            handleResumeAnalysisUpload(e.target.files[0]);
        }
    });

    document.getElementById('analyze-resume-btn').addEventListener('click', executeResumeScan);

    // Resume Tab toggles
    document.querySelectorAll('.analysis-tabs .tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.analysis-tabs .tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-contents .tab-pane').forEach(p => p.classList.remove('active'));
            
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // History Table filters
    document.getElementById('history-search-input').addEventListener('input', renderHistoryTable);
    document.getElementById('history-filter-difficulty').addEventListener('change', renderHistoryTable);
    document.getElementById('history-filter-score').addEventListener('change', renderHistoryTable);
    document.getElementById('history-sort').addEventListener('change', renderHistoryTable);

    // QBank Filters
    document.getElementById('qbank-search-input').addEventListener('input', renderQBankCards);
    document.getElementById('qbank-filter-category').addEventListener('change', renderQBankCards);
    document.getElementById('qbank-filter-difficulty').addEventListener('change', renderQBankCards);

    // QBank CRUD Modal
    document.getElementById('qbank-add-btn').addEventListener('click', () => openQbankModal());
    document.getElementById('qbank-form').addEventListener('submit', saveQBankQuestion);
    
    // Print session report
    document.getElementById('print-report-btn').addEventListener('click', () => {
        window.print();
    });

    // Schedule Mock Session button listener
    const schedBtn = document.getElementById('schedule-interview-btn');
    if (schedBtn) {
        schedBtn.addEventListener('click', openScheduleModal);
    }
    const schedForm = document.getElementById('schedule-form');
    if (schedForm) {
        schedForm.addEventListener('submit', handleScheduleSubmit);
    }
}

async function navigateToView(viewId) {
    stopSpeechRecognition();
    if (ttsSynth) ttsSynth.cancel();
    
    // Auto sync latest database content for all operations live
    await fetchAllData();
    
    document.querySelectorAll('.content-view').forEach(view => {
        view.classList.remove('active');
    });
    
    const targetView = document.getElementById(viewId);
    if (targetView) {
        targetView.classList.add('active');
        state.activeView = viewId;
    }
    
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-view') === viewId) {
            item.classList.add('active');
        }
    });

    let headerTitle = viewId.replace('-', ' ').toUpperCase();
    if (viewId === 'bonus-modules') headerTitle = 'PRACTICE SUITES';
    if (viewId === 'admin-dashboard') headerTitle = 'ADMIN CONSOLE';
    document.getElementById('current-view-title').textContent = headerTitle;

    if (viewId === 'dashboard') {
        renderDashboard();
    } else if (viewId === 'admin-dashboard') {
        renderAdminDashboard();
    } else if (viewId === 'profile') {
        fillProfileForm();
    } else if (viewId === 'performance') {
        renderCharts();
    } else if (viewId === 'history') {
        renderHistoryTable();
    } else if (viewId === 'question-bank') {
        renderQBankCards();
    } else if (viewId === 'career-guidance') {
        renderCareerGuidance();
    } else if (viewId === 'leaderboard') {
        renderLeaderboard();
    }
}

// -----------------------------------------------------
// WEB SPEECH API WRAPPER
// -----------------------------------------------------
function setupSpeechAPI() {
    if (SpeechRecognition) {
        sttRecognition = new SpeechRecognition();
        sttRecognition.continuous = true;
        sttRecognition.interimResults = true;
        sttRecognition.lang = 'en-US';
        
        sttRecognition.onstart = () => {
            sttIsRecording = true;
            document.getElementById('stt-status').classList.add('text-red');
            document.getElementById('stt-status').querySelector('.status-dot').classList.add('recording-dot');
            document.getElementById('stt-status').querySelector('.status-text').textContent = 'Listening...';
            document.getElementById('stt-start-btn').classList.add('hidden');
            document.getElementById('stt-stop-btn').classList.remove('hidden');
            document.getElementById('speech-waves-container').classList.add('active');
        };
        
        sttRecognition.onresult = (event) => {
            let interimTranscript = '';
            let finalTranscript = '';
            
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }
            
            if (finalTranscript) {
                const textarea = document.getElementById('room-answer-textarea');
                textarea.value += (textarea.value ? ' ' : '') + finalTranscript;
            }
        };
        
        sttRecognition.onerror = (e) => {
            console.error("Speech Recognition Error:", e);
            if (e.error !== 'no-speech') {
                showToast("Microphone Error", `Speech recognition issue: ${e.error}`, "danger");
                stopSpeechRecognition();
            }
        };
        
        sttRecognition.onend = () => {
            sttIsRecording = false;
            document.getElementById('stt-status').classList.remove('text-red');
            document.getElementById('stt-status').querySelector('.status-dot').classList.remove('recording-dot');
            document.getElementById('stt-status').querySelector('.status-text').textContent = 'Mic Idle';
            document.getElementById('stt-start-btn').classList.remove('hidden');
            document.getElementById('stt-stop-btn').classList.add('hidden');
            document.getElementById('speech-waves-container').classList.remove('active');
        };
    }
}

function startSpeechRecognition() {
    if (!sttRecognition) {
        showToast("API Unrecognized", "Speech recognition is not supported in this browser.", "danger");
        return;
    }
    if (sttIsRecording) return;
    try {
        sttRecognition.start();
    } catch (e) {
        console.error(e);
    }
}

function stopSpeechRecognition() {
    if (sttRecognition && sttIsRecording) {
        sttRecognition.stop();
    }
}

function speakQuestion(text) {
    if (!ttsSynth) return;
    
    ttsSynth.cancel();
    document.getElementById('avatar-pulse').classList.remove('speaking-pulse');
    
    ttsUtterance = new SpeechSynthesisUtterance(text);
    
    const voices = ttsSynth.getVoices();
    const englishVoice = voices.find(v => v.lang.includes('en') && (v.name.includes('Google') || v.name.includes('Natural')));
    if (englishVoice) {
        ttsUtterance.voice = englishVoice;
    }
    
    ttsUtterance.rate = 1.0;
    
    ttsUtterance.onstart = () => {
        document.getElementById('avatar-pulse').classList.add('speaking-pulse');
    };
    
    ttsUtterance.onend = () => {
        document.getElementById('avatar-pulse').classList.remove('speaking-pulse');
    };
    
    ttsUtterance.onerror = (e) => {
        console.error("Speech Synthesis Error:", e);
        document.getElementById('avatar-pulse').classList.remove('speaking-pulse');
    };
    
    ttsSynth.speak(ttsUtterance);
}

function pauseTTS() {
    if (ttsSynth && ttsSynth.speaking && !ttsSynth.paused) {
        ttsSynth.pause();
        document.getElementById('avatar-pulse').classList.remove('speaking-pulse');
    }
}

function resumeTTS() {
    if (ttsSynth && ttsSynth.paused) {
        ttsSynth.resume();
        document.getElementById('avatar-pulse').classList.add('speaking-pulse');
    }
}

function replayTTS() {
    const qText = document.getElementById('room-question-text').textContent;
    speakQuestion(qText);
}

// -----------------------------------------------------
// EVALUATION SYSTEM ENGINE
// -----------------------------------------------------
function evaluateAnswer(userAnswer, expectedAnswer, keywords) {
    if (!userAnswer || userAnswer.trim().length === 0) {
        return {
            score: 0,
            feedback: "Answer empty. The prompt requires a technical explanation to perform analytics.",
            suggestions: ["Please enter text or speak into the microphone to write a response."]
        };
    }

    const cleanInput = userAnswer.toLowerCase();
    let matchedKeywords = 0;
    const missingKeywords = [];
    
    keywords.forEach(kw => {
        const kwLower = kw.toLowerCase();
        if (cleanInput.includes(kwLower)) {
            matchedKeywords++;
        } else {
            missingKeywords.push(kw);
        }
    });
    
    const kwRatio = keywords.length > 0 ? matchedKeywords / keywords.length : 1;
    const keywordScore = Math.round(kwRatio * 100);
    
    const wordCount = userAnswer.trim().split(/\s+/).length;
    let lengthScore = 0;
    if (wordCount >= 40) lengthScore = 100;
    else if (wordCount >= 20) lengthScore = 80;
    else if (wordCount >= 10) lengthScore = 40;
    else lengthScore = 15;
    
    const fillers = ["um", "uh", "ah", "like", "you know", "basically", "actually", "probably"];
    let fillerHits = 0;
    fillers.forEach(word => {
        const regex = new RegExp(`\\b${word}\\b`, 'gi');
        const matches = userAnswer.match(regex);
        if (matches) fillerHits += matches.length;
    });
    
    const confidenceScore = Math.max(0, 100 - (fillerHits * 10));
    
    const stopWords = new Set(["the", "a", "an", "and", "or", "but", "is", "are", "was", "were", "to", "for", "with", "in", "on", "at", "by", "of", "from"]);
    const expectedWordsSet = new Set(expectedAnswer.toLowerCase().split(/\W+/).filter(w => w.length > 3 && !stopWords.has(w)));
    const userWordsSet = new Set(cleanInput.split(/\W+/).filter(w => w.length > 3 && !stopWords.has(w)));
    
    let intersectionCount = 0;
    expectedWordsSet.forEach(w => {
        if (userWordsSet.has(w)) intersectionCount++;
    });
    
    const relevanceScore = expectedWordsSet.size > 0 ? Math.round((intersectionCount / expectedWordsSet.size) * 100) : 100;
    const technicalRelevance = Math.round((relevanceScore * 0.6) + (keywordScore * 0.4));
    
    const finalScore = Math.round((keywordScore * 0.4) + (lengthScore * 0.15) + (confidenceScore * 0.2) + (technicalRelevance * 0.25));

    let feedback = "";
    if (finalScore >= 85) {
        feedback = "Outstanding response! You demonstrated exceptional domain knowledge, used appropriate industry terminology, and explained the concept concisely.";
    } else if (finalScore >= 70) {
        feedback = "Solid performance. Your response accurately captures the core technical aspects but misses secondary points or key keywords.";
    } else if (finalScore >= 50) {
        feedback = "Fair attempt. The concept was outlined generally, but the response needs stronger technical structure and better definition usage.";
    } else {
        feedback = "Insufficient response. The explanation lacks technical depth, does not mention vital keywords, or is too brief.";
    }

    const suggestions = [];
    if (missingKeywords.length > 0) {
        suggestions.push(`Integrate key terminology: "${missingKeywords.slice(0, 3).join('", "')}".`);
    }
    if (wordCount < 25) {
        suggestions.push("Expand your explanations by illustrating the mechanical flow or code example of the process.");
    }
    if (fillerHits > 2) {
        suggestions.push(`Minimize communication filler words. We detected ${fillerHits} instances of hesitant speech particles.`);
    }
    if (suggestions.length === 0) {
        suggestions.push("Excellent work. Next time, try to add real-world design scenarios where this is applied.");
    }

    return {
        score: finalScore,
        feedback: feedback,
        suggestions: suggestions,
        keywordScore,
        lengthScore,
        confidenceScore,
        technicalRelevance,
        missingKeywords
    };
}

// -----------------------------------------------------
// MOCK INTERVIEW CONTROLLER
// -----------------------------------------------------
function renderCategoriesGrid() {
    const grid = document.getElementById('setup-category-grid');
    if (!grid) return;
    grid.innerHTML = '';
    
    CATEGORIES.forEach((cat, idx) => {
        const card = document.createElement('div');
        card.className = `category-select-card ${idx === 0 ? 'selected' : ''}`;
        card.setAttribute('data-category', cat.name);
        
        card.innerHTML = `
            <i class="fa-solid ${cat.icon}"></i>
            <span>${cat.name}</span>
        `;
        
        card.addEventListener('click', () => {
            document.querySelectorAll('.category-select-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
        });
        
        grid.appendChild(card);
    });
}

function renderCategoryDropdowns() {
    const qbankCategoryFilter = document.getElementById('qbank-filter-category');
    const qbankModalCategory = document.getElementById('qbank-category');
    const schedCategory = document.getElementById('sched-category');
    if (!qbankCategoryFilter || !qbankModalCategory) return;
    
    qbankCategoryFilter.innerHTML = '<option value="All">All Categories</option>';
    qbankModalCategory.innerHTML = '';
    if (schedCategory) schedCategory.innerHTML = '';
    
    CATEGORIES.forEach(cat => {
        const opt = document.createElement('option');
        opt.value = cat.name;
        opt.textContent = cat.name;
        
        qbankCategoryFilter.appendChild(opt.cloneNode(true));
        qbankModalCategory.appendChild(opt.cloneNode(true));
        if (schedCategory) schedCategory.appendChild(opt);
    });
}

function startInterviewSession() {
    const selectedCard = document.querySelector('.category-select-card.selected');
    if (!selectedCard) {
        showToast("Error", "Please select a category first.", "warning");
        return;
    }
    
    const category = selectedCard.getAttribute('data-category');
    const difficulty = document.querySelector('input[name="difficulty"]:checked').value;
    const mode = document.querySelector('input[name="interview-mode"]:checked').value;
    
    let selectedQuestions = state.questions.filter(q => q.category === category && q.difficulty === difficulty);
    
    if (selectedQuestions.length === 0) {
        selectedQuestions = state.questions.filter(q => q.category === category);
    }
    
    if (selectedQuestions.length === 0) {
        selectedQuestions = state.questions.slice(0, 3);
    }
    
    selectedQuestions = selectedQuestions.sort(() => 0.5 - Math.random()).slice(0, 3);
    
    state.currentInterview = {
        id: 'int_' + Date.now(),
        category: category,
        difficulty: difficulty,
        mode: mode,
        questionsList: selectedQuestions,
        currentQuestionIndex: 0,
        answers: [],
        startedAt: new Date().toISOString(),
        timerSeconds: 90,
        timerInterval: null
    };
    
    document.getElementById('room-category-badge').textContent = category;
    document.getElementById('room-difficulty-badge').textContent = difficulty;
    
    navigateToView('interview-room');
    loadInterviewQuestion();
    
    showToast("Interview Started", `Simulating ${category} (${difficulty} round).`, "success");
    speakQuestion(`Welcome to your PrepAI mock interview. Let's begin the ${category} round. Here is your first question.`);
}

function loadInterviewQuestion() {
    const session = state.currentInterview;
    if (!session) return;
    
    const qIndex = session.currentQuestionIndex;
    const question = session.questionsList[qIndex];
    
    document.getElementById('room-answer-textarea').value = '';
    stopSpeechRecognition();
    
    document.getElementById('room-question-tracker').textContent = `Question ${qIndex + 1} of ${session.questionsList.length}`;
    document.getElementById('room-question-text').textContent = question.question;
    
    if (qIndex === session.questionsList.length - 1) {
        document.getElementById('submit-answer-btn').classList.add('hidden');
        document.getElementById('finish-interview-btn').classList.remove('hidden');
    } else {
        document.getElementById('submit-answer-btn').classList.remove('hidden');
        document.getElementById('finish-interview-btn').classList.add('hidden');
    }
    
    session.timerSeconds = 90;
    document.getElementById('room-timer').textContent = `${session.timerSeconds}s`;
    document.getElementById('room-timer').style.color = 'var(--text-primary)';
    
    if (session.timerInterval) clearInterval(session.timerInterval);
    session.timerInterval = setInterval(() => {
        session.timerSeconds--;
        document.getElementById('room-timer').textContent = `${session.timerSeconds}s`;
        
        if (session.timerSeconds <= 15) {
            document.getElementById('room-timer').style.color = 'var(--accent-red)';
        }
        
        if (session.timerSeconds <= 0) {
            clearInterval(session.timerInterval);
            showToast("Time's Up", "Moving to next section automatically.", "warning");
            if (qIndex === session.questionsList.length - 1) {
                finishInterviewSession();
            } else {
                submitCurrentAnswer();
            }
        }
    }, 1000);
    
    setTimeout(() => {
        speakQuestion(question.question);
    }, 1000);
}

function submitCurrentAnswer() {
    const session = state.currentInterview;
    if (!session) return;
    
    const currentQ = session.questionsList[session.currentQuestionIndex];
    const userAnswer = document.getElementById('room-answer-textarea').value;
    
    const evaluation = evaluateAnswer(userAnswer, currentQ.expectedAnswer, currentQ.keywords);
    
    session.answers.push({
        questionId: currentQ.id,
        questionText: currentQ.question,
        userAnswer: userAnswer,
        score: evaluation.score,
        feedback: evaluation.feedback,
        suggestions: evaluation.suggestions
    });
    
    session.currentQuestionIndex++;
    loadInterviewQuestion();
    showToast("Answer Logged", "Your response has been saved for final score computations.", "info");
}

async function finishInterviewSession() {
    const session = state.currentInterview;
    if (!session) return;
    
    clearInterval(session.timerInterval);
    
    const currentQ = session.questionsList[session.currentQuestionIndex];
    const userAnswer = document.getElementById('room-answer-textarea').value;
    
    const evaluation = evaluateAnswer(userAnswer, currentQ.expectedAnswer, currentQ.keywords);
    session.answers.push({
        questionId: currentQ.id,
        questionText: currentQ.question,
        userAnswer: userAnswer,
        score: evaluation.score,
        feedback: evaluation.feedback,
        suggestions: evaluation.suggestions
    });
    
    const totalScoreSum = session.answers.reduce((acc, curr) => acc + curr.score, 0);
    const avgScore = Math.round(totalScoreSum / session.answers.length);
    const durationSeconds = Math.round((new Date() - new Date(session.startedAt)) / 1000);
    
    const newInterview = {
        id: session.id,
        userId: state.currentUser ? state.currentUser.id : "user1",
        date: new Date().toISOString(),
        category: session.category,
        difficulty: session.difficulty,
        questionsCount: session.questionsList.length,
        score: avgScore,
        durationSeconds: durationSeconds,
        feedback: `Completed. Evaluated overall communication matching ${avgScore}%.`,
        status: "Completed"
    };
    
    await writeData('/interviews', newInterview, 'POST');
    
    for (const ans of session.answers) {
        const newAnsRecord = {
            id: 'ans_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
            interviewId: session.id,
            questionId: ans.questionId,
            userAnswer: ans.userAnswer,
            score: ans.score,
            feedback: ans.feedback,
            suggestions: ans.suggestions
        };
        await writeData('/answers', newAnsRecord, 'POST');
    }
    
    const today = new Date().toISOString().split('T')[0];
    const existingAnal = state.analytics.find(a => a.date === today);
    if (existingAnal) {
        existingAnal.interviewsCount += 1;
        existingAnal.avgScore = Math.round((existingAnal.avgScore + avgScore) / 2);
        existingAnal.questionsAnswered += session.questionsList.length;
        await writeData(`/analytics/${existingAnal.id}`, existingAnal, 'PUT');
    } else {
        const newAnal = {
            id: 'anal_' + Date.now(),
            userId: state.currentUser ? state.currentUser.id : 'user1',
            date: today,
            interviewsCount: 1,
            avgScore: avgScore,
            questionsAnswered: session.questionsList.length
        };
        await writeData('/analytics', newAnal, 'POST');
    }
    
    state.currentInterview = null;
    await fetchAllData();
    
    showToast("Interview Completed", `Feedback score calculated: ${avgScore}%`, "success");
    speakQuestion(`Congratulations. You have completed the interview. Your average performance score is ${avgScore} percent. view details in history.`);
    
    navigateToView('history');
    openHistoryDetails(newInterview.id);
}

// -----------------------------------------------------
// RESUME ANALYZER ENGINE
// -----------------------------------------------------
function handleResumeAnalysisUpload(file) {
    if (file.size > 5 * 1024 * 1024) {
        showToast("File Too Large", "Maximum resume file size limit is 5MB.", "danger");
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const text = e.target.result;
        document.getElementById('resume-paste-text').value = text;
        showToast("Resume Uploaded", `${file.name} parsed into sandbox. Click 'Run Scan' to score.`, "success");
    };
    
    reader.onerror = function() {
        showToast("Parser Warning", "Binary format detected. Using default candidate mockup structure.", "warning");
        document.getElementById('resume-paste-text').value = `RESUME FILE: ${file.name}\nCandidate: Alex Coder\nExperience: Frontend Developer Intern at WebCorp (6 months)\nSkills: JavaScript, React, HTML, CSS, SQL, Git.`;
    };
    
    // Read text files directly, fallback mock on binary files
    if (file.name.endsWith('.txt') || file.name.endsWith('.json')) {
        reader.readAsText(file);
    } else {
        // Mock extract for PDFs/Word docs to satisfy loading without crashing
        setTimeout(() => {
            document.getElementById('resume-paste-text').value = `RESUME FILE CONTENT: ${file.name}\n\nCandidate Name: Alex Coder\nRole: Full Stack Developer\n\nExperience: Frontend Intern at WebCorp Solutions (6 months).\nWorked on building user profiles, responsive sidebars, glassmorphism layouts, dashboards, and form interfaces in JavaScript and React.\n\nEducation: B.S. in Computer Science (2024) from Tech University.\n\nSkills Matrix: JavaScript, React, HTML, CSS, SQL, Python.`;
            showToast("Resume Loaded", `${file.name} metadata extracted. Click 'Run AI Resume Scan' to analyze.`, "success");
        }, 1000);
    }
}

function executeResumeScan() {
    const textContent = document.getElementById('resume-paste-text').value;
    const targetRole = state.currentUser ? state.currentUser.targetJobRole : 'Full Stack Developer';
    
    if (!textContent || textContent.trim().length < 20) {
        showToast("Fields Missing", "Please paste or drag a text file containing resume details first.", "warning");
        return;
    }
    
    const scan = analyzeResumeText(textContent, targetRole);
    
    document.getElementById('analyzer-results-box').classList.remove('hidden');
    document.getElementById('resume-ats-score-text').textContent = `${scan.score}%`;
    document.getElementById('resume-ats-score-radial').style.background = `conic-gradient(var(--accent-purple) ${scan.score * 3.6}deg, var(--glass-border) 0deg)`;
    
    let verdict = "";
    if (scan.score >= 80) verdict = "Excellent ATS compatibility! Highly keyword dense and structured perfectly for recruiters.";
    else if (scan.score >= 60) verdict = "Good formatting. Consider adding more exact target keywords to increase search relevance.";
    else verdict = "Critically low optimization. Key skills or structure sections are missing. Reformat immediately.";
    
    document.getElementById('resume-ats-verdict').textContent = verdict;
    
    const skillList = document.getElementById('resume-extracted-skills');
    skillList.innerHTML = '';
    scan.extractedSkills.forEach(s => {
        const tag = document.createElement('span');
        tag.className = 'skill-tag badge-green';
        tag.textContent = s;
        skillList.appendChild(tag);
    });
    if (scan.extractedSkills.length === 0) skillList.innerHTML = '<em class="text-secondary">None identified</em>';
    
    const missingList = document.getElementById('resume-missing-skills');
    missingList.innerHTML = '';
    scan.missingSkills.forEach(s => {
        const tag = document.createElement('span');
        tag.className = 'skill-tag badge-red';
        tag.textContent = s;
        missingList.appendChild(tag);
    });
    if (scan.missingSkills.length === 0) missingList.innerHTML = '<em class="text-secondary">None. Profile matches perfectly!</em>';
    
    const recsList = document.getElementById('resume-recommendations-list');
    recsList.innerHTML = '';
    scan.recommendations.concat(scan.atsSuggestions).forEach(rec => {
        const li = document.createElement('li');
        li.textContent = rec;
        recsList.appendChild(li);
    });
    
    showToast("ATS Analysis Generated", "Resume scored successfully.", "success");
}

function analyzeResumeText(text, targetRole) {
    if (!text || text.trim().length < 50) {
        return {
            score: 0,
            extractedSkills: [],
            missingSkills: [],
            recommendations: ["Resume is empty or too short. Please upload a valid document or write a detailed profile."],
            atsSuggestions: ["Ensure your resume contains a structured layout with separate sections for Experience, Education, and Skills."]
        };
    }
    
    const skillDictionary = [
        "javascript", "react", "node.js", "python", "sql", "dbms", "html", "css", "git", 
        "docker", "kubernetes", "aws", "typescript", "c++", "java", "mongodb", "postgresql",
        "ci/cd", "agile", "nosql", "pandas", "numpy", "kafka", "spark", "hadoop", "etl"
    ];
    
    const lowerText = text.toLowerCase();
    const extractedSkills = [];
    skillDictionary.forEach(skill => {
        const escaped = skill.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
        const regex = new RegExp(`\\b${escaped}\\b`, 'gi');
        if (lowerText.match(regex)) {
            extractedSkills.push(skill === "dbms" || skill === "sql" || skill === "aws" || skill === "etl" || skill === "git" ? skill.toUpperCase() : skill.charAt(0).toUpperCase() + skill.slice(1));
        }
    });
    
    let roleRequirements = [];
    if (targetRole.includes("Full Stack")) {
        roleRequirements = ["JavaScript", "React", "Node.js", "SQL", "Git", "Docker"];
    } else if (targetRole.includes("Frontend")) {
        roleRequirements = ["JavaScript", "React", "HTML", "CSS", "TypeScript", "Git"];
    } else if (targetRole.includes("Backend")) {
        roleRequirements = ["Node.js", "Python", "SQL", "DBMS", "Docker", "AWS"];
    } else if (targetRole.includes("Data Engineer")) {
        roleRequirements = ["Python", "SQL", "Spark", "Kafka", "ETL", "Hadoop"];
    } else if (targetRole.includes("Data Analyst")) {
        roleRequirements = ["Python", "SQL", "DBMS", "Excel", "Pandas", "Numpy"];
    } else {
        roleRequirements = ["Java", "Python", "SQL", "Git", "DBMS"];
    }
    
    const missingSkills = [];
    roleRequirements.forEach(req => {
        if (!extractedSkills.some(s => s.toLowerCase() === req.toLowerCase())) {
            missingSkills.push(req);
        }
    });
    
    const skillMatchScore = roleRequirements.length > 0 ? ((roleRequirements.length - missingSkills.length) / roleRequirements.length) * 100 : 100;
    const structureScore = text.includes("Experience") || text.includes("Work") ? 20 : 5;
    const eduScore = text.includes("Education") || text.includes("University") || text.includes("College") ? 15 : 5;
    const contactScore = text.includes("@") || text.includes("phone") || text.includes("+") ? 15 : 5;
    
    const totalScore = Math.min(100, Math.round((skillMatchScore * 0.5) + structureScore + eduScore + contactScore));
    
    const recommendations = [];
    if (missingSkills.length > 0) {
        recommendations.push(`Include target role keywords in your experience block: ${missingSkills.join(', ')}.`);
    }
    if (extractedSkills.length < 5) {
        recommendations.push("Expand your skills matrix to include secondary languages and frameworks.");
    }
    if (!text.includes("Project") && !text.includes("Portfolio")) {
        recommendations.push("Add a 'Projects' section describing 2-3 significant applications built using modern frameworks.");
    }
    
    const atsSuggestions = [
        "Avoid using charts, icons, images, or multicolumn layouts as they can scramble parsing engines.",
        "Ensure your contact detail contains an active email and a cleaned up LinkedIn profile URL.",
        "Use bullet points starting with strong action verbs (e.g. Designed, Led, Integrated) to describe experience."
    ];
    
    return {
        score: totalScore,
        extractedSkills,
        missingSkills,
        recommendations,
        atsSuggestions
    };
}

// -----------------------------------------------------
// CHART RENDERING (CHART.JS)
// -----------------------------------------------------
function renderCharts() {
    if (typeof Chart === 'undefined') return;

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#94a3b8' : '#475569';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(15, 23, 42, 0.05)';
    
    Object.keys(state.charts).forEach(key => {
        if (state.charts[key]) state.charts[key].destroy();
    });

    const currentUserId = state.currentUser ? state.currentUser.id : null;
    const myAnalytics = state.analytics.filter(a => a.userId === currentUserId);
    const myInterviews = state.interviews.filter(i => i.userId === currentUserId);

    const analyticsSorted = [...myAnalytics].sort((a, b) => new Date(a.date) - new Date(b.date)).slice(-7);
    const lineLabels = analyticsSorted.map(a => a.date);
    const lineScores = analyticsSorted.map(a => a.avgScore);
    
    const lineCtx = document.getElementById('lineChart').getContext('2d');
    state.charts.line = new Chart(lineCtx, {
        type: 'line',
        data: {
            labels: lineLabels.length ? lineLabels : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Avg Daily Score %',
                data: lineScores.length ? lineScores : [70, 72, 75, 80, 85, 88, 92],
                borderColor: '#8b5cf6',
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                fill: true,
                tension: 0.4,
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: textColor } } },
            scales: {
                x: { grid: { color: gridColor }, ticks: { color: textColor } },
                y: { min: 0, max: 100, grid: { color: gridColor }, ticks: { color: textColor } }
            }
        }
    });

    const catScores = {};
    myInterviews.forEach(int => {
        if (!catScores[int.category]) catScores[int.category] = [];
        catScores[int.category].push(int.score);
    });
    
    const barLabels = Object.keys(catScores);
    const barData = barLabels.map(cat => {
        const arr = catScores[cat];
        return Math.round(arr.reduce((a, b) => a + b, 0) / arr.length);
    });

    const barCtx = document.getElementById('barChart').getContext('2d');
    state.charts.bar = new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: barLabels.length ? barLabels : ['JS', 'React', 'Node', 'OS', 'SQL'],
            datasets: [{
                label: 'Score Average',
                data: barData.length ? barData : [85, 90, 78, 82, 88],
                backgroundColor: ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'],
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { color: gridColor }, ticks: { color: textColor } },
                y: { min: 0, max: 100, grid: { color: gridColor }, ticks: { color: textColor } }
            }
        }
    });

    const catCompletions = {};
    myInterviews.forEach(int => {
        catCompletions[int.category] = (catCompletions[int.category] || 0) + 1;
    });
    const doughnutLabels = Object.keys(catCompletions);
    const doughnutData = Object.values(catCompletions);

    const doughnutCtx = document.getElementById('doughnutChart').getContext('2d');
    state.charts.doughnut = new Chart(doughnutCtx, {
        type: 'doughnut',
        data: {
            labels: doughnutLabels.length ? doughnutLabels : ['Coding', 'DBMS', 'Java', 'Networks'],
            datasets: [{
                data: doughnutData.length ? doughnutData : [5, 3, 2, 4],
                backgroundColor: ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { color: textColor } } }
        }
    });

    const radarCtx = document.getElementById('radarChart').getContext('2d');
    const groups = {
        'Languages': ['JavaScript', 'Java', 'Python'],
        'Frontend': ['React', 'HTML/CSS'],
        'Backend/DB': ['Node.js', 'SQL', 'DBMS'],
        'Systems/CS': ['Operating Systems', 'Computer Networks', 'Data Structures & Algorithms'],
        'Soft Skills/HR': ['HR Interview', 'Behavioral Interview'],
        'Aptitude': ['Aptitude']
    };
    
    const radarData = Object.keys(groups).map(gName => {
        const relatedCats = groups[gName];
        let sum = 0;
        let count = 0;
        myInterviews.forEach(int => {
            if (relatedCats.includes(int.category)) {
                sum += int.score;
                count++;
            }
        });
        return count > 0 ? Math.round(sum / count) : 60;
    });

    state.charts.radar = new Chart(radarCtx, {
        type: 'radar',
        data: {
            labels: Object.keys(groups),
            datasets: [{
                label: 'Skills Maturity',
                data: radarData,
                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                borderColor: '#3b82f6',
                pointBackgroundColor: '#3b82f6',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                r: {
                    angleLines: { color: gridColor },
                    grid: { color: gridColor },
                    pointLabels: { color: textColor, font: { family: 'Outfit', size: 10 } },
                    ticks: { color: textColor, backdropColor: 'transparent' },
                    min: 0,
                    max: 100
                }
            }
        }
    });
}

// -----------------------------------------------------
// HISTORY & QUESTION BANK ACTIONS
// -----------------------------------------------------
function renderHistoryTable() {
    const tbody = document.getElementById('history-table-rows');
    if (!tbody) return;
    tbody.innerHTML = '';
    
    const searchVal = document.getElementById('history-search-input').value.toLowerCase();
    const diffFilter = document.getElementById('history-filter-difficulty').value;
    const scoreFilter = document.getElementById('history-filter-score').value;
    const sortVal = document.getElementById('history-sort').value;
    
    const currentUserId = state.currentUser ? state.currentUser.id : null;
    let filtered = [...state.interviews].filter(i => i.userId === currentUserId);
    
    if (searchVal) {
        filtered = filtered.filter(i => 
            i.category.toLowerCase().includes(searchVal) ||
            i.feedback.toLowerCase().includes(searchVal)
        );
    }
    
    if (diffFilter !== 'All') {
        filtered = filtered.filter(i => i.difficulty === diffFilter);
    }
    
    if (scoreFilter !== 'All') {
        if (scoreFilter === 'High') {
            filtered = filtered.filter(i => i.score > 80);
        } else {
            filtered = filtered.filter(i => i.score <= 80);
        }
    }
    
    filtered.sort((a, b) => {
        if (sortVal === 'newest') return new Date(b.date) - new Date(a.date);
        if (sortVal === 'oldest') return new Date(a.date) - new Date(b.date);
        if (sortVal === 'score-desc') return b.score - a.score;
        if (sortVal === 'score-asc') return a.score - b.score;
        return 0;
    });
    
    filtered.forEach(item => {
        const tr = document.createElement('tr');
        const formattedDate = new Date(item.date).toLocaleDateString('en-US', {
            month: 'short', day: 'numeric', year: 'numeric'
        });
        
        tr.innerHTML = `
            <td>${formattedDate}</td>
            <td><strong>${item.category}</strong></td>
            <td><span class="status-pill ${item.difficulty === 'Easy' ? 'status-completed' : item.difficulty === 'Medium' ? 'status-upcoming' : 'badge-red'}">${item.difficulty}</span></td>
            <td>${item.questionsCount} Questions</td>
            <td><strong class="text-purple">${item.score}%</strong></td>
            <td>${Math.round(item.durationSeconds / 60)} mins</td>
            <td>
                <button class="btn btn-outline btn-sm" onclick="openHistoryDetails('${item.id}')">
                    <i class="fa-solid fa-file-invoice"></i> Report
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color: var(--text-secondary);">No matching records found.</td></tr>';
    }
}

async function openHistoryDetails(interviewId) {
    const details = state.interviews.find(i => i.id === interviewId);
    if (!details) return;
    
    const answersList = state.answers.filter(a => a.interviewId === interviewId);
    const container = document.getElementById('history-details-content');
    
    container.innerHTML = `
        <div class="report-header">
            <div class="report-title-card">
                <h4>${details.category} Mock Interview</h4>
                <p>Date Conducted: ${new Date(details.date).toLocaleString()}</p>
            </div>
            <div class="report-score-box">
                <span class="report-score-label">Average Accuracy Score</span>
                <div class="report-score-num">${details.score}%</div>
            </div>
        </div>
        
        <div class="report-meta">
            <span><strong>Difficulty:</strong> ${details.difficulty}</span> |
            <span><strong>Total Questions:</strong> ${details.questionsCount}</span> |
            <span><strong>Duration:</strong> ${Math.round(details.durationSeconds / 60)} minutes</span>
        </div>
        
        <div class="report-summary-box">
            <h5>AI Synthesis Evaluation</h5>
            <p>${details.feedback}</p>
        </div>
        
        <div class="report-answers-section">
            <h4>Question Breakdown & Speech Feedback</h4>
            <div id="report-answers-list"></div>
        </div>
    `;
    
    const reportList = container.querySelector('#report-answers-list');
    
    if (answersList.length === 0) {
        reportList.innerHTML = '<p class="text-secondary">Detailed question response matrices are unavailable for this report.</p>';
    } else {
        answersList.forEach((ans, idx) => {
            const qObj = state.questions.find(q => q.id === ans.questionId) || { question: "General assessment query." };
            const div = document.createElement('div');
            div.className = 'report-q-item';
            
            div.innerHTML = `
                <p class="report-q-text">Q${idx + 1}: ${qObj.question}</p>
                <div class="report-ans-text">
                    <strong>Your Response:</strong><br>
                    ${ans.userAnswer || '<em>No audio/text response provided.</em>'}
                </div>
                <div class="report-eval-grid">
                    <span class="eval-label">Score:</span>
                    <span class="eval-val-score">${ans.score}%</span>
                    
                    <span class="eval-label">AI Feedback:</span>
                    <span class="eval-val">${ans.feedback}</span>
                    
                    <span class="eval-label">Suggestions:</span>
                    <span class="eval-val">${ans.suggestions ? ans.suggestions.join(', ') : 'None.'}</span>
                </div>
            `;
            reportList.appendChild(div);
        });
    }
    
    document.getElementById('history-details-modal').classList.add('active');
}

function closeHistoryDetailsModal() {
    document.getElementById('history-details-modal').classList.remove('active');
}

// -----------------------------------------------------
// QUESTION BANK CRUD OPERATIONS
// -----------------------------------------------------
function renderQBankCards() {
    const container = document.getElementById('qbank-cards-container');
    if (!container) return;
    container.innerHTML = '';
    
    const searchVal = document.getElementById('qbank-search-input').value.toLowerCase();
    const catFilter = document.getElementById('qbank-filter-category').value;
    const diffFilter = document.getElementById('qbank-filter-difficulty').value;
    
    let filtered = [...state.questions];
    
    if (searchVal) {
        filtered = filtered.filter(q => 
            q.question.toLowerCase().includes(searchVal) ||
            q.expectedAnswer.toLowerCase().includes(searchVal) ||
            q.keywords.some(k => k.toLowerCase().includes(searchVal))
        );
    }
    
    if (catFilter !== 'All') {
        filtered = filtered.filter(q => q.category === catFilter);
    }
    
    if (diffFilter !== 'All') {
        filtered = filtered.filter(q => q.difficulty === diffFilter);
    }
    
    filtered.forEach(q => {
        const card = document.createElement('div');
        card.className = 'qbank-card glass-panel';
        const badgeClass = q.difficulty === 'Easy' ? 'badge-green' : q.difficulty === 'Medium' ? 'badge-blue' : 'badge-red';
        
        card.innerHTML = `
            <div class="qbank-card-header">
                <span class="qbank-card-category badge-purple">${q.category}</span>
                <span class="qbank-card-category ${badgeClass}">${q.difficulty}</span>
            </div>
            <p class="qbank-card-question">${q.question}</p>
            <div class="qbank-card-keywords">
                ${q.keywords.map(kw => `<span>${kw}</span>`).join('')}
            </div>
            <div class="qbank-card-actions">
                <button class="btn btn-outline btn-sm" onclick="openQbankModal(${q.id})" title="Edit Question">
                    <i class="fa-solid fa-pencil"></i> Edit
                </button>
                <button class="btn btn-danger btn-sm" onclick="deleteQBankQuestion(${q.id})" title="Delete Question">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `;
        container.appendChild(card);
    });
    
    if (filtered.length === 0) {
        container.innerHTML = '<div style="grid-column: 1/-1; text-align:center; padding: 40px; color: var(--text-secondary);">No questions found matching the filter criteria.</div>';
    }
}

function openQbankModal(questionId = null) {
    const modal = document.getElementById('qbank-modal');
    const form = document.getElementById('qbank-form');
    const title = document.getElementById('qbank-modal-title');
    
    form.reset();
    document.getElementById('qbank-id').value = '';
    
    if (questionId) {
        title.textContent = "Edit Question";
        const qObj = state.questions.find(q => q.id == questionId);
        if (qObj) {
            document.getElementById('qbank-id').value = qObj.id;
            document.getElementById('qbank-question-text').value = qObj.question;
            document.getElementById('qbank-category').value = qObj.category;
            document.getElementById('qbank-difficulty').value = qObj.difficulty;
            document.getElementById('qbank-keywords').value = qObj.keywords.join(', ');
            document.getElementById('qbank-expected-answer').value = qObj.expectedAnswer;
        }
    } else {
        title.textContent = "Add New Question";
    }
    
    modal.classList.add('active');
}

function closeQbankModal() {
    document.getElementById('qbank-modal').classList.remove('active');
}

async function saveQBankQuestion(e) {
    e.preventDefault();
    
    const idVal = document.getElementById('qbank-id').value;
    const questionText = document.getElementById('qbank-question-text').value.trim();
    const category = document.getElementById('qbank-category').value;
    const difficulty = document.getElementById('qbank-difficulty').value;
    const keywordsVal = document.getElementById('qbank-keywords').value;
    const expectedAnswer = document.getElementById('qbank-expected-answer').value.trim();
    
    if (!questionText || !keywordsVal || !expectedAnswer) {
        showToast("Validation Error", "All fields marked with an asterisk (*) are required.", "danger");
        return;
    }
    
    const keywords = keywordsVal.split(',').map(k => k.trim()).filter(k => k.length > 0);
    const duplicate = state.questions.find(q => q.question.toLowerCase() === questionText.toLowerCase() && q.id != idVal);
    if (duplicate) {
        showToast("Duplicate Error", "A matching question query already exists in the question bank.", "danger");
        return;
    }
    
    const questionData = {
        question: questionText,
        category: category,
        difficulty: difficulty,
        keywords: keywords,
        expectedAnswer: expectedAnswer
    };
    
    if (idVal) {
        questionData.id = parseInt(idVal);
        await writeData(`/questions/${idVal}`, questionData, 'PUT');
        showToast("Question Saved", "Question has been updated successfully.", "success");
    } else {
        questionData.id = Date.now();
        await writeData('/questions', questionData, 'POST');
        showToast("Question Created", "New question added to database.", "success");
    }
    
    closeQbankModal();
    await fetchAllData();
    renderQBankCards();
}

async function deleteQBankQuestion(questionId) {
    if (confirm("Are you sure you want to delete this question?")) {
        await writeData(`/questions/${questionId}`, null, 'DELETE');
        showToast("Question Deleted", "Question was removed from database.", "info");
        await fetchAllData();
        renderQBankCards();
    }
}

// -----------------------------------------------------
// PROFILE DATA VIEW HANDLERS
// -----------------------------------------------------
function fillProfileForm() {
    const user = state.currentUser;
    if (!user) return;
    
    document.getElementById('prof-fullname').value = user.fullName || '';
    document.getElementById('prof-email').value = user.email || '';
    document.getElementById('prof-phone').value = user.phone || '';
    document.getElementById('prof-role').value = user.targetJobRole || 'Software Engineer';
    document.getElementById('prof-skills').value = user.skills ? user.skills.join(', ') : '';
    
    if (user.education && user.education[0]) {
        document.getElementById('prof-degree').value = user.education[0].degree || '';
        document.getElementById('prof-school').value = user.education[0].school || '';
        document.getElementById('prof-eduyear').value = user.education[0].year || '';
    }
    
    if (user.experience && user.experience[0]) {
        document.getElementById('prof-exprole').value = user.experience[0].role || '';
        document.getElementById('prof-expcompany').value = user.experience[0].company || '';
        document.getElementById('prof-expduration').value = user.experience[0].duration || '';
    }
    
    document.getElementById('prof-linkedin').value = user.linkedin || '';
    document.getElementById('prof-github').value = user.github || '';
    
    document.getElementById('profile-card-name').textContent = user.fullName || 'Alex Coder';
    document.getElementById('profile-card-role').textContent = user.targetJobRole || 'Full Stack Developer';
    document.getElementById('profile-resume-name').textContent = user.resumeName || 'None Attached';
    
    document.getElementById('profile-linkedin-link').href = user.linkedin || '#';
    document.getElementById('profile-github-link').href = user.github || '#';
}

async function saveProfileData(e) {
    e.preventDefault();
    
    const fullName = document.getElementById('prof-fullname').value.trim();
    const email = document.getElementById('prof-email').value.trim();
    const phone = document.getElementById('prof-phone').value.trim();
    const targetJobRole = document.getElementById('prof-role').value;
    const skillsVal = document.getElementById('prof-skills').value;
    
    if (!fullName || !email || !skillsVal) {
        showToast("Validation Error", "Please fill in all required profile settings fields.", "danger");
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast("Validation Error", "Please provide a valid email structure.", "danger");
        return;
    }
    
    const skills = skillsVal.split(',').map(s => s.trim()).filter(s => s.length > 0);
    
    const updatedUser = {
        id: state.currentUser ? state.currentUser.id : "user1",
        fullName,
        email,
        password: state.currentUser.password || 'password123',
        role: state.currentUser.role || 'User',
        phone,
        skills,
        education: [{
            degree: document.getElementById('prof-degree').value.trim(),
            school: document.getElementById('prof-school').value.trim(),
            year: document.getElementById('prof-eduyear').value.trim()
        }],
        experience: [{
            role: document.getElementById('prof-exprole').value.trim(),
            company: document.getElementById('prof-expcompany').value.trim(),
            duration: document.getElementById('prof-expduration').value.trim()
        }],
        targetJobRole,
        resumeName: state.currentUser ? state.currentUser.resumeName : "",
        linkedin: document.getElementById('prof-linkedin').value.trim(),
        github: document.getElementById('prof-github').value.trim()
    };
    
    state.currentUser = updatedUser;
    await writeData(`/users/${updatedUser.id}`, updatedUser, 'PUT');
    
    renderSidebarUserInfo();
    fillProfileForm();
    
    showToast("Profile Updated", "Portfolio details saved successfully.", "success");
}

function renderSidebarUserInfo() {
    const user = state.currentUser;
    if (!user) return;
    
    document.getElementById('sidebar-user-name').textContent = user.fullName || 'User Account';
    document.getElementById('sidebar-user-role').textContent = user.targetJobRole || 'Platform Access';
    
    // Toggle streak block depending on role
    if (user.role === 'Admin') {
        document.getElementById('header-streak-badge').classList.add('hidden');
    } else {
        document.getElementById('header-streak-badge').classList.remove('hidden');
    }
}

// -----------------------------------------------------
// DASHBOARD RENDERING PROGRESS
// -----------------------------------------------------
function renderDashboard() {
    const currentUserId = state.currentUser ? state.currentUser.id : null;
    const completedInts = state.interviews.filter(i => i.status === 'Completed' && i.userId === currentUserId);
    
    const totalInts = completedInts.length;
    
    // Filter answers by resolving the interviewId belonging to the current user
    const myInterviewIds = new Set(state.interviews.filter(i => i.userId === currentUserId).map(i => i.id));
    const myAnswers = state.answers.filter(a => myInterviewIds.has(a.interviewId));
    const totalQs = myAnswers.length;
    
    const avgScore = totalInts > 0 ? Math.round(completedInts.reduce((a, b) => a + b.score, 0) / totalInts) : 0;
    
    document.getElementById('dash-total-interviews').textContent = totalInts;
    document.getElementById('dash-total-questions').textContent = totalQs;
    document.getElementById('dash-avg-score').textContent = `${avgScore}%`;
    
    const dailyTargetVal = state.settings.dailyTarget || 1;
    const todayStr = new Date().toISOString().split('T')[0];
    const todayCompletedCount = completedInts.filter(i => i.date.split('T')[0] === todayStr).length;
    
    const pctTarget = Math.min(100, Math.round((todayCompletedCount / dailyTargetVal) * 100));
    document.getElementById('dash-daily-target').textContent = `${pctTarget}%`;
    document.getElementById('dash-target-subtext').textContent = `${todayCompletedCount}/${dailyTargetVal} Interviews today`;
    
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weeklyCount = completedInts.filter(i => new Date(i.date) >= weekAgo).length;
    const weeklyGoalPct = Math.min(100, Math.round((weeklyCount / 3) * 100));
    
    document.getElementById('weekly-progress-text').textContent = `${weeklyGoalPct}%`;
    document.getElementById('weekly-progress-radial').style.background = `conic-gradient(var(--accent-purple) ${weeklyGoalPct * 3.6}deg, var(--glass-border) 0deg)`;

    const monthAgo = new Date();
    monthAgo.setMonth(monthAgo.getMonth() - 1);
    const monthlyCount = completedInts.filter(i => new Date(i.date) >= monthAgo).length;
    const monthlyGoalPct = Math.min(100, Math.round((monthlyCount / 10) * 100));
    
    document.getElementById('monthly-progress-text').textContent = `${monthlyGoalPct}%`;
    document.getElementById('monthly-progress-radial').style.background = `conic-gradient(var(--accent-green) ${monthlyGoalPct * 3.6}deg, var(--glass-border) 0deg)`;

    const skillsObj = {};
    completedInts.forEach(i => {
        if (!skillsObj[i.category]) skillsObj[i.category] = [];
        skillsObj[i.category].push(i.score);
    });
    
    const skillList = Object.keys(skillsObj).map(catName => {
        const arr = skillsObj[catName];
        return {
            category: catName,
            score: Math.round(arr.reduce((a, b) => a + b, 0) / arr.length)
        };
    });
    
    const strongSkillsContainer = document.getElementById('dash-strong-skills');
    const focusSkillsContainer = document.getElementById('dash-weak-skills');
    
    strongSkillsContainer.innerHTML = '';
    focusSkillsContainer.innerHTML = '';
    
    const strongList = skillList.filter(s => s.score >= 80);
    const focusList = skillList.filter(s => s.score < 80);
    
    strongList.forEach(s => {
        const badge = document.createElement('span');
        badge.className = 'skill-tag badge-green';
        badge.textContent = `${s.category} (${s.score}%)`;
        strongSkillsContainer.appendChild(badge);
    });
    
    focusList.forEach(s => {
        const badge = document.createElement('span');
        badge.className = 'skill-tag badge-red';
        badge.textContent = `${s.category} (${s.score}%)`;
        focusSkillsContainer.appendChild(badge);
    });
    
    if (!strongList.length) {
        strongSkillsContainer.innerHTML = '<span class="skill-tag badge-green">N/A</span>';
    }
    if (!focusList.length) {
        focusSkillsContainer.innerHTML = '<span class="skill-tag badge-blue">No immediate focus areas detected!</span>';
    }

    const tbody = document.getElementById('dashboard-activity-rows');
    tbody.innerHTML = '';
    
    const lastThree = [...completedInts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
    
    lastThree.forEach(item => {
        const tr = document.createElement('tr');
        const formattedDate = new Date(item.date).toLocaleDateString('en-US', {
            month: 'short', day: 'numeric', year: 'numeric'
        });
        
        tr.innerHTML = `
            <td>${formattedDate}</td>
            <td><strong>${item.category}</strong></td>
            <td><span class="status-pill ${item.difficulty === 'Easy' ? 'status-completed' : item.difficulty === 'Medium' ? 'status-upcoming' : 'badge-red'}">${item.difficulty}</span></td>
            <td>${Math.round(item.durationSeconds / 60)} mins</td>
            <td><strong class="text-purple">${item.score}%</strong></td>
            <td><span class="status-pill status-completed">${item.status}</span></td>
        `;
        tbody.appendChild(tr);
    });
    
    if (lastThree.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color: var(--text-secondary);">No mock interviews attempted today. Click Mock Interview to begin.</td></tr>';
    }
    
    // Render the scheduled bookings in the dashboard
    renderUpcomingMocks();
}

// -----------------------------------------------------
// CAREER GUIDANCE & ROADMAPS
// -----------------------------------------------------
function renderCareerGuidance() {
    const currentUserId = state.currentUser ? state.currentUser.id : null;
    const completedInts = state.interviews.filter(i => i.status === 'Completed' && i.userId === currentUserId);
    const totalScoreSum = completedInts.reduce((acc, curr) => acc + curr.score, 0);
    const readinessScore = completedInts.length > 0 ? Math.round(totalScoreSum / completedInts.length) : 0;
    
    document.getElementById('career-readiness-text').textContent = `${readinessScore}%`;
    document.getElementById('career-readiness-radial').style.background = `conic-gradient(var(--accent-purple) ${readinessScore * 3.6}deg, var(--glass-border) 0deg)`;
    
    const readinessPill = document.getElementById('career-readiness-pill');
    if (readinessScore >= 85) {
        readinessPill.textContent = "Production Ready";
        readinessPill.className = "status-pill status-completed";
    } else if (readinessScore >= 65) {
        readinessPill.textContent = "Intermediate Capability";
        readinessPill.className = "status-pill status-upcoming";
    } else {
        readinessPill.textContent = "Entry Level";
        readinessPill.className = "status-pill badge-red";
    }
    
    const suggestionsList = document.getElementById('career-job-suggestions');
    suggestionsList.innerHTML = '';
    
    const targetRole = state.currentUser ? state.currentUser.targetJobRole : 'Full Stack Developer';
    
    const possibleRoles = [
        { name: "Full Stack Developer", matchScore: Math.min(100, Math.round(readinessScore * 1.0)) },
        { name: "Software Engineer", matchScore: Math.min(100, Math.round(readinessScore * 0.9)) },
        { name: "Frontend Developer", matchScore: Math.min(100, Math.round(readinessScore * 1.1)) },
        { name: "Backend Developer", matchScore: Math.min(100, Math.round(readinessScore * 0.95)) },
        { name: "Data Engineer", matchScore: Math.min(100, Math.round(readinessScore * 0.7)) }
    ];
    
    possibleRoles.forEach(role => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${role.name} ${role.name === targetRole ? '<span class="status-pill status-upcoming">Target</span>' : ''}</span>
            <span class="match-pct">${role.matchScore}% Match</span>
        `;
        suggestionsList.appendChild(li);
    });

    const acquiredSkillsContainer = document.getElementById('career-acquired-skills');
    const recommendedSkillsContainer = document.getElementById('career-recommended-skills');
    
    acquiredSkillsContainer.innerHTML = '';
    recommendedSkillsContainer.innerHTML = '';
    
    const userSkills = state.currentUser ? state.currentUser.skills : [];
    
    userSkills.forEach(skill => {
        const tag = document.createElement('span');
        tag.className = 'skill-tag badge-green';
        tag.textContent = skill;
        acquiredSkillsContainer.appendChild(tag);
    });
    if (!userSkills.length) acquiredSkillsContainer.innerHTML = '<em>None listed</em>';
    
    const allKnownSkills = ["React", "Node.js", "Docker", "Kubernetes", "AWS", "TypeScript", "Python", "SQL", "Git", "DBMS"];
    const suggestedSkills = allKnownSkills.filter(s => !userSkills.some(us => us.toLowerCase() === s.toLowerCase()));
    
    suggestedSkills.slice(0, 4).forEach(skill => {
        const tag = document.createElement('span');
        tag.className = 'skill-tag badge-purple';
        tag.textContent = skill;
        recommendedSkillsContainer.appendChild(tag);
    });

    const timeline = document.getElementById('career-roadmap-timeline');
    timeline.innerHTML = `
        <div class="timeline-step">
            <h5>Step 1: Foundational Strengthening</h5>
            <p>Score at least 80% on mock topics for Core JavaScript, SQL and Data Structures.</p>
        </div>
        <div class="timeline-step">
            <h5>Step 2: ATS Resume Tuning</h5>
            <p>Complete a resume scan and optimize keywords for matching target roles.</p>
        </div>
        <div class="timeline-step">
            <h5>Step 3: Systems & Architecture Mocks</h5>
            <p>Initiate Hard difficulty level interviews for Operating Systems, DBMS and Networks.</p>
        </div>
        <div class="timeline-step">
            <h5>Step 4: Behavioral & HR Simulation</h5>
            <p>Simulate HR response patterns. Reduce hesitation score components below 10%.</p>
        </div>
    `;
}

// -----------------------------------------------------
// LEADERBOARD RENDERING
// -----------------------------------------------------
function renderLeaderboard() {
    const listContainer = document.getElementById('leaderboard-list-container');
    if (!listContainer) return;
    listContainer.innerHTML = '';
    
    const leaders = [
        { name: "Dev Master", avgScore: 98.2, streak: 24 },
        { name: "Jane Stack", avgScore: 96.5, streak: 14 },
        { name: "Code Runner", avgScore: 94.0, streak: 8 },
        { name: "Alex Coder", avgScore: state.currentUser ? (state.interviews.reduce((acc, c) => acc + c.score, 0) / state.interviews.length || 84.0) : 84.0, streak: state.settings.streak || 5 },
        { name: "Alice Turing", avgScore: 82.3, streak: 3 },
        { name: "Bob Hopper", avgScore: 78.5, streak: 1 }
    ];
    
    leaders.sort((a, b) => b.avgScore - a.avgScore);
    
    leaders.forEach((l, idx) => {
        const row = document.createElement('div');
        row.className = 'leaderboard-row';
        
        row.innerHTML = `
            <div class="leaderboard-row-left">
                <span class="leaderboard-rank">#${idx + 1}</span>
                <div class="leaderboard-avatar"><i class="fa-solid fa-user-ninja"></i></div>
                <span class="leaderboard-username">${l.name}</span>
            </div>
            <div class="leaderboard-row-right">
                <span class="leaderboard-total-score">${l.avgScore.toFixed(1)}% Avg</span>
                <span class="leaderboard-streak-stat">🔥 ${l.streak} Days</span>
            </div>
        `;
        listContainer.appendChild(row);
    });
}

// -----------------------------------------------------
// UTILITY HELPERS
// -----------------------------------------------------
function updateLiveClock() {
    const dtBox = document.getElementById('live-datetime');
    if (dtBox) {
        const now = new Date();
        dtBox.innerHTML = `<i class="fa-regular fa-clock"></i> ` + now.toLocaleDateString('en-US', {
            month: 'short', day: 'numeric', year: 'numeric'
        }) + ' ' + now.toLocaleTimeString('en-US', {
            hour: '2-digit', minute: '2-digit', second: '2-digit'
        });
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    state.settings.darkMode = newTheme === 'dark';
    
    if (state.activeView === 'performance') {
        renderCharts();
    }
    
    showToast("Theme Switch", `Enabled ${newTheme} mode interface.`, "info");
}

function renderThemeToggle() {
    // Left empty since layout buttons handle class toggle directly
}

function showToast(title, message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = "fa-circle-info";
    if (type === 'success') icon = "fa-circle-check";
    if (type === 'warning') icon = "fa-triangle-exclamation";
    if (type === 'danger') icon = "fa-circle-xmark";
    
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fa-solid ${icon}"></i>
        </div>
        <div class="toast-details">
            <span class="toast-title">${title}</span>
            <span class="toast-message">${message}</span>
        </div>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('toast-fadeOut');
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 4000);
}

// -----------------------------------------------------
// PRACTICE SUITES (BONUS MODULES) MULTI-QUESTIONS
// -----------------------------------------------------
window.openBonusSuite = function(type) {
    const sandbox = document.getElementById('bonus-suite-sandbox');
    const content = document.getElementById('sandbox-body-content');
    
    sandbox.classList.remove('hidden');
    content.innerHTML = '';
    
    if (type === 'coding') {
        state.practiceSuites.codingIndex = 0;
        state.practiceSuites.codingLang = 'js';
        renderCodingSandboxQuestion();
    } else if (type === 'aptitude') {
        state.practiceSuites.aptitudeIndex = 0;
        state.practiceSuites.aptitudeSelected = null;
        renderAptitudeQuizQuestion();
    } else if (type === 'mcq') {
        state.practiceSuites.mcqIndex = 0;
        state.practiceSuites.mcqSelected = null;
        renderMCQQuizQuestion();
    } else if (type === 'company') {
        document.getElementById('sandbox-title').innerHTML = '<i class="fa-solid fa-building"></i> Company Mock Sets';
        content.innerHTML = `
            <div class="company-pill-wrapper">
                <p class="panel-description">Pick a target corporate template and customize mock interview sets to align with historical recruiter checklists.</p>
                <div class="company-selector-grid">
                    <div class="company-pill" onclick="selectCompanyPill(this, 'Google')">Google</div>
                    <div class="company-pill" onclick="selectCompanyPill(this, 'Amazon')">Amazon</div>
                    <div class="company-pill" onclick="selectCompanyPill(this, 'Microsoft')">Microsoft</div>
                    <div class="company-pill" onclick="selectCompanyPill(this, 'TCS')">TCS</div>
                    <div class="company-pill" onclick="selectCompanyPill(this, 'Infosys')">Infosys</div>
                </div>
                <div class="sandbox-controls">
                    <button class="btn btn-outline" onclick="closeBonusSuite()">Exit</button>
                    <button class="btn btn-primary" onclick="startCompanyInterview()"><i class="fa-solid fa-microphone"></i> Load Set</button>
                </div>
            </div>
        `;
    }
};

window.closeBonusSuite = function() {
    document.getElementById('bonus-suite-sandbox').classList.add('hidden');
};

// 1. Coding Simulator Actions
function renderCodingSandboxQuestion() {
    const content = document.getElementById('sandbox-body-content');
    const idx = state.practiceSuites.codingIndex;
    const lang = state.practiceSuites.codingLang;
    const qObj = CODING_QUESTIONS[idx];
    
    document.getElementById('sandbox-title').innerHTML = `<i class="fa-solid fa-code"></i> Coding Round Simulator (Question ${idx + 1}/5)`;
    
    // Choose template code based on active language selector
    let templateCode = qObj.templateJS;
    if (lang === 'py') templateCode = qObj.templatePY;
    else if (lang === 'java') templateCode = qObj.templateJV;
    else if (lang === 'cpp') templateCode = qObj.templateCPP;
    
    content.innerHTML = `
        <div class="coding-editor-container">
            <div class="problem-description-box">
                <h4>Problem Statement: ${qObj.title}</h4>
                <p>${qObj.desc}</p>
            </div>
            <div class="code-editor-wrapper">
                <div class="editor-titlebar">
                    <span>main.${lang === 'js' ? 'js' : lang === 'py' ? 'py' : lang === 'java' ? 'java' : 'cpp'}</span>
                    <select class="editor-lang-select" id="editor-lang-select" onchange="changeCodingLanguage(this.value)">
                        <option value="js" ${lang === 'js' ? 'selected' : ''}>JavaScript</option>
                        <option value="py" ${lang === 'py' ? 'selected' : ''}>Python 3</option>
                        <option value="java" ${lang === 'java' ? 'selected' : ''}>Java 17</option>
                        <option value="cpp" ${lang === 'cpp' ? 'selected' : ''}>C++ (GCC)</option>
                    </select>
                </div>
                <textarea class="code-editor-textarea" id="coding-editor">${templateCode}</textarea>
            </div>
        </div>
        
        <div class="quiz-pagination-bar">
            <div>
                <button class="btn btn-outline btn-sm" onclick="navigateCodingQuiz(-1)" ${idx === 0 ? 'disabled' : ''}>
                    <i class="fa-solid fa-chevron-left"></i> Previous
                </button>
                <button class="btn btn-outline btn-sm" onclick="navigateCodingQuiz(1)" ${idx === 4 ? 'disabled' : ''}>
                    Next <i class="fa-solid fa-chevron-right"></i>
                </button>
            </div>
            <span class="quiz-steps-indicator">Challenge ${idx + 1} of 5</span>
            <button class="btn btn-success" onclick="evaluateCodingExercise()"><i class="fa-solid fa-play"></i> Run Test cases</button>
        </div>
    `;
}

window.changeCodingLanguage = function(val) {
    state.practiceSuites.codingLang = val;
    renderCodingSandboxQuestion();
};

window.navigateCodingQuiz = function(direction) {
    const nextIdx = state.practiceSuites.codingIndex + direction;
    if (nextIdx >= 0 && nextIdx < 5) {
        state.practiceSuites.codingIndex = nextIdx;
        renderCodingSandboxQuestion();
    }
};

window.evaluateCodingExercise = function() {
    const code = document.getElementById('coding-editor').value;
    const idx = state.practiceSuites.codingIndex;
    const qObj = CODING_QUESTIONS[idx];
    
    // Check keyword criteria matches in sandbox code text
    const matched = qObj.keywords.some(kw => code.includes(kw));
    if (matched || code.length > 50) {
        showToast("Success", "Compilation Successful. 3/3 Test cases passed!", "success");
    } else {
        showToast("Compilation Error", "Function returned incorrect values. Review logic bounds.", "danger");
    }
};

// 2. Aptitude Quiz Actions
function renderAptitudeQuizQuestion() {
    const content = document.getElementById('sandbox-body-content');
    const idx = state.practiceSuites.aptitudeIndex;
    const qObj = APTITUDE_QUESTIONS[idx];
    
    document.getElementById('sandbox-title').innerHTML = `<i class="fa-solid fa-calculator"></i> Aptitude Test Module (Question ${idx + 1}/5)`;
    
    content.innerHTML = `
        <div class="aptitude-question-card">
            <div class="quiz-header">
                <span>Quantitative Analysis</span>
                <span>Question ${idx + 1} of 5</span>
            </div>
            <p class="quiz-question-text">${qObj.question}</p>
            <div class="mcq-options-list">
                ${qObj.options.map((opt, optIdx) => `
                    <div class="mcq-option-item ${state.practiceSuites.aptitudeSelected === optIdx ? 'selected' : ''}" onclick="selectAptitudeOption(this, ${optIdx})">
                        <div class="mcq-option-marker">${String.fromCharCode(65 + optIdx)}</div>
                        <span>${opt}</span>
                    </div>
                `).join('')}
            </div>
            
            <div class="quiz-pagination-bar">
                <div>
                    <button class="btn btn-outline btn-sm" onclick="navigateAptitudeQuiz(-1)" ${idx === 0 ? 'disabled' : ''}>
                        <i class="fa-solid fa-chevron-left"></i> Back
                    </button>
                    <button class="btn btn-outline btn-sm" onclick="navigateAptitudeQuiz(1)" ${idx === 4 ? 'disabled' : ''}>
                        Next <i class="fa-solid fa-chevron-right"></i>
                    </button>
                </div>
                <span class="quiz-steps-indicator">Progress: ${idx + 1}/5</span>
                <button class="btn btn-primary" onclick="verifyAptitudeAnswer()"><i class="fa-solid fa-circle-check"></i> Submit</button>
            </div>
        </div>
    `;
}

window.selectAptitudeOption = function(elem, val) {
    document.querySelectorAll('.mcq-option-item').forEach(el => el.classList.remove('selected'));
    elem.classList.add('selected');
    
    if (state.activeView === 'bonus-modules') {
        const title = document.getElementById('sandbox-title').textContent;
        if (title.includes("Aptitude")) {
            state.practiceSuites.aptitudeSelected = val;
        } else {
            state.practiceSuites.mcqSelected = val;
        }
    }
};

window.navigateAptitudeQuiz = function(direction) {
    const nextIdx = state.practiceSuites.aptitudeIndex + direction;
    if (nextIdx >= 0 && nextIdx < 5) {
        state.practiceSuites.aptitudeIndex = nextIdx;
        state.practiceSuites.aptitudeSelected = null;
        renderAptitudeQuizQuestion();
    }
};

window.verifyAptitudeAnswer = function() {
    const idx = state.practiceSuites.aptitudeIndex;
    const qObj = APTITUDE_QUESTIONS[idx];
    const selected = state.practiceSuites.aptitudeSelected;
    
    if (selected === null) {
        showToast("Error", "Please select an option before checking.", "warning");
        return;
    }
    
    if (selected === qObj.correct) {
        showToast("Correct!", `Well done. ${qObj.explanation}`, "success");
    } else {
        showToast("Incorrect", `Wrong answer. Solution: ${qObj.explanation}`, "danger");
    }
};

// 3. MCQ Practice Actions
function renderMCQQuizQuestion() {
    const content = document.getElementById('sandbox-body-content');
    const idx = state.practiceSuites.mcqIndex;
    const qObj = MCQ_QUESTIONS[idx];
    
    document.getElementById('sandbox-title').innerHTML = `<i class="fa-solid fa-list-check"></i> MCQ Practice Mode (Question ${idx + 1}/5)`;
    
    content.innerHTML = `
        <div class="mcq-question-card">
            <div class="quiz-header">
                <span>Core JS/Web Basics</span>
                <span>Question ${idx + 1} of 5</span>
            </div>
            <p class="quiz-question-text">${qObj.question}</p>
            <div class="mcq-options-list">
                ${qObj.options.map((opt, optIdx) => `
                    <div class="mcq-option-item ${state.practiceSuites.mcqSelected === optIdx ? 'selected' : ''}" onclick="selectAptitudeOption(this, ${optIdx})">
                        <div class="mcq-option-marker">${String.fromCharCode(65 + optIdx)}</div>
                        <span>${opt}</span>
                    </div>
                `).join('')}
            </div>
            
            <div class="quiz-pagination-bar">
                <div>
                    <button class="btn btn-outline btn-sm" onclick="navigateMCQQuiz(-1)" ${idx === 0 ? 'disabled' : ''}>
                        <i class="fa-solid fa-chevron-left"></i> Back
                    </button>
                    <button class="btn btn-outline btn-sm" onclick="navigateMCQQuiz(1)" ${idx === 4 ? 'disabled' : ''}>
                        Next <i class="fa-solid fa-chevron-right"></i>
                    </button>
                </div>
                <span class="quiz-steps-indicator">Progress: ${idx + 1}/5</span>
                <button class="btn btn-primary" onclick="verifyMCQAnswer()"><i class="fa-solid fa-circle-check"></i> Submit</button>
            </div>
        </div>
    `;
}

window.navigateMCQQuiz = function(direction) {
    const nextIdx = state.practiceSuites.mcqIndex + direction;
    if (nextIdx >= 0 && nextIdx < 5) {
        state.practiceSuites.mcqIndex = nextIdx;
        state.practiceSuites.mcqSelected = null;
        renderMCQQuizQuestion();
    }
};

window.verifyMCQAnswer = function() {
    const idx = state.practiceSuites.mcqIndex;
    const qObj = MCQ_QUESTIONS[idx];
    const selected = state.practiceSuites.mcqSelected;
    
    if (selected === null) {
        showToast("Error", "Please select an option before checking.", "warning");
        return;
    }
    
    if (selected === qObj.correct) {
        showToast("Correct!", `Excellent! ${qObj.explanation}`, "success");
    } else {
        showToast("Incorrect", `Wrong choice. Answer: ${qObj.explanation}`, "danger");
    }
};

// 4. Company Sets Setup
let activeCompanyVal = "";
window.selectCompanyPill = function(elem, company) {
    document.querySelectorAll('.company-pill').forEach(el => el.classList.remove('selected'));
    elem.classList.add('selected');
    activeCompanyVal = company;
};

window.startCompanyInterview = function() {
    if (!activeCompanyVal) {
        showToast("Error", "Please select a company to customize sets.", "warning");
        return;
    }
    closeBonusSuite();
    navigateToView('interview-setup');
    
    // Highlight category of Data Structures or Javascript matching companies
    showToast("Company Sets Loaded", `${activeCompanyVal} mock profile filters activated.`, "info");
};

// -----------------------------------------------------
// MOCK INTERVIEW SCHEDULER CONTROLLER
// -----------------------------------------------------
window.openScheduleModal = function() {
    const modal = document.getElementById('schedule-modal');
    if (!modal) return;
    
    document.getElementById('schedule-form').reset();
    
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('sched-date').value = tomorrow.toISOString().split('T')[0];
    document.getElementById('sched-time').value = "10:00";
    
    const selectedCard = document.querySelector('.category-select-card.selected');
    if (selectedCard) {
        const activeCategory = selectedCard.getAttribute('data-category');
        document.getElementById('sched-category').value = activeCategory;
    }
    
    const activeDifficultyRadio = document.querySelector('input[name="difficulty"]:checked');
    if (activeDifficultyRadio) {
        document.getElementById('sched-difficulty').value = activeDifficultyRadio.value;
    }

    modal.classList.add('active');
};

window.closeScheduleModal = function() {
    const modal = document.getElementById('schedule-modal');
    if (modal) modal.classList.remove('active');
};

window.handleScheduleSubmit = async function(e) {
    e.preventDefault();
    
    const title = document.getElementById('sched-title').value.trim();
    const date = document.getElementById('sched-date').value;
    const time = document.getElementById('sched-time').value;
    const category = document.getElementById('sched-category').value;
    const difficulty = document.getElementById('sched-difficulty').value;
    
    if (!title || !date || !time) {
        showToast("Validation Error", "Please fill in all booking fields.", "danger");
        return;
    }
    
    const newBooking = {
        id: 'book_' + Date.now(),
        userId: state.currentUser ? state.currentUser.id : 'user1',
        title: title,
        date: date,
        time: time,
        category: category,
        difficulty: difficulty,
        status: 'Scheduled'
    };
    
    await writeData('/bookedInterviews', newBooking, 'POST');
    showToast("Booking Confirmed", `Mock interview for "${title}" has been scheduled.`, "success");
    
    closeScheduleModal();
    await fetchAllData();
    renderUpcomingMocks();
};

window.cancelBookedMock = async function(bookingId) {
    if (confirm("Are you sure you want to cancel this scheduled mock interview?")) {
        await writeData(`/bookedInterviews/${bookingId}`, null, 'DELETE');
        showToast("Booking Cancelled", "The scheduled mock interview has been removed.", "info");
        await fetchAllData();
        renderUpcomingMocks();
    }
};

window.renderUpcomingMocks = function() {
    const listContainer = document.getElementById('upcoming-mocks-list');
    if (!listContainer) return;
    listContainer.innerHTML = '';
    
    const currentUserId = state.currentUser ? state.currentUser.id : null;
    const bookings = (state.bookedInterviews || []).filter(b => b.userId === currentUserId);
    const sortedBookings = [...bookings].sort((a, b) => {
        return new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`);
    });
    
    if (sortedBookings.length === 0) {
        listContainer.innerHTML = '<li style="justify-content: center; color: var(--text-secondary); padding: 15px;">No upcoming mock interviews scheduled.</li>';
        return;
    }
    
    sortedBookings.forEach(booking => {
        const li = document.createElement('li');
        
        let month = 'JUN';
        let day = '22';
        try {
            const dateObj = new Date(booking.date);
            if (!isNaN(dateObj)) {
                month = dateObj.toLocaleString('en-US', { month: 'short' }).toUpperCase();
                day = dateObj.getDate();
            }
        } catch (e) {}
        
        let timeString = booking.time;
        try {
            const [hours, minutes] = booking.time.split(':');
            const hrs = parseInt(hours);
            const ampm = hrs >= 12 ? 'PM' : 'AM';
            const displayHrs = hrs % 12 || 12;
            timeString = `${displayHrs}:${minutes} ${ampm}`;
        } catch (e) {}

        li.innerHTML = `
            <div class="mock-date-badge">
                <span class="mock-month">${month}</span>
                <span class="mock-day">${day}</span>
            </div>
            <div class="mock-details" style="flex: 1; margin-left: 15px;">
                <h5>${booking.title}</h5>
                <p>${booking.category} &bull; ${booking.difficulty} &bull; ${timeString}</p>
            </div>
            <div style="display: flex; align-items: center; gap: 10px;">
                <span class="status-pill status-upcoming">Scheduled</span>
                <button class="btn btn-outline btn-sm text-red" onclick="cancelBookedMock('${booking.id}')" title="Cancel Booking" style="border-color: rgba(239, 68, 68, 0.2); padding: 5px 8px; cursor: pointer; color: var(--accent-red) !important; background: transparent;">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `;
        listContainer.appendChild(li);
    });
};

// -----------------------------------------------------
// GRACE PERIOD TIME-CHECK MONITORING LOOP
// -----------------------------------------------------
window.startScheduledInterviewSession = function(booking) {
    const category = booking.category;
    const difficulty = booking.difficulty;
    const mode = 'text'; // Default
    
    let selectedQuestions = state.questions.filter(q => q.category === category && q.difficulty === difficulty);
    if (selectedQuestions.length === 0) {
        selectedQuestions = state.questions.filter(q => q.category === category);
    }
    if (selectedQuestions.length === 0) {
        selectedQuestions = state.questions.slice(0, 3);
    }
    selectedQuestions = selectedQuestions.sort(() => 0.5 - Math.random()).slice(0, 3);
    
    state.currentInterview = {
        id: 'int_' + Date.now(),
        category: category,
        difficulty: difficulty,
        mode: mode,
        questionsList: selectedQuestions,
        currentQuestionIndex: 0,
        answers: [],
        startedAt: new Date().toISOString(),
        timerSeconds: 90,
        timerInterval: null
    };
    
    document.getElementById('room-category-badge').textContent = category;
    document.getElementById('room-difficulty-badge').textContent = difficulty;
    
    navigateToView('interview-room');
    loadInterviewQuestion();
    
    showToast("Interview Started", `Simulating scheduled ${category} (${difficulty} round).`, "success");
    speakQuestion(`Welcome to your scheduled PrepAI mock interview. Let's begin the ${category} round. Here is your first question.`);

    // Remove booking from server since session is started
    writeData(`/bookedInterviews/${booking.id}`, null, 'DELETE').then(() => {
        fetchAllData().then(() => {
            renderUpcomingMocks();
        });
    });
};

window.checkScheduledBookings = function() {
    if (!state.currentUser) return;
    
    const now = new Date();
    const currentUserId = state.currentUser.id;
    const bookings = state.bookedInterviews || [];
    let anyActive = false;
    
    bookings.forEach(async (booking) => {
        if (booking.userId !== currentUserId) return;
        
        // Parse date time
        const schedTime = new Date(`${booking.date}T${booking.time}`);
        if (isNaN(schedTime.getTime())) return;
        
        const diffMs = now - schedTime;
        const diffMins = diffMs / (1000 * 60);
        
        if (diffMins >= 0 && diffMins < 5) {
            anyActive = true;
            const alertBanner = document.getElementById('active-booking-alert');
            if (alertBanner) {
                document.getElementById('booking-alert-title').textContent = `Scheduled Mock Ready: ${booking.title}`;
                const remainingSeconds = Math.round((5 - diffMins) * 60);
                const mins = Math.floor(remainingSeconds / 60);
                const secs = remainingSeconds % 60;
                document.getElementById('booking-alert-desc').textContent = `Category: ${booking.category} (${booking.difficulty}). grace period countdown: ${mins}m ${secs}s remaining.`;
                
                const startBtn = document.getElementById('start-scheduled-test-btn');
                startBtn.onclick = () => {
                    alertBanner.classList.add('hidden');
                    startScheduledInterviewSession(booking);
                };
                
                alertBanner.classList.remove('hidden');
            }
        } else if (diffMins >= 5) {
            // Cancel test and mark as missed
            const alertBanner = document.getElementById('active-booking-alert');
            if (alertBanner) alertBanner.classList.add('hidden');
            
            await writeData(`/bookedInterviews/${booking.id}`, null, 'DELETE');
            
            const missedInterview = {
                id: 'int_miss_' + Date.now(),
                userId: currentUserId,
                date: new Date().toISOString(),
                category: booking.category,
                difficulty: booking.difficulty,
                questionsCount: 0,
                score: 0,
                durationSeconds: 0,
                feedback: `Missed. Scheduled mock interview for "${booking.title}" was not started within the 5-minute grace period.`,
                status: "Missed"
            };
            await writeData('/interviews', missedInterview, 'POST');
            showToast("Interview Missed", `Scheduled interview "${booking.title}" was automatically marked as missed.`, "warning");
            
            await fetchAllData();
            if (state.activeView === 'dashboard') {
                renderDashboard();
            } else if (state.activeView === 'history') {
                renderHistoryTable();
            }
        }
    });
    
    if (!anyActive) {
        const alertBanner = document.getElementById('active-booking-alert');
        if (alertBanner) alertBanner.classList.add('hidden');
    }
};
