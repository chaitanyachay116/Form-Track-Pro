// ----------------------
// Global Elements
const loginPage = document.getElementById('loginPage');
const mainApp = document.getElementById('mainApp');
const roleSelect = document.getElementById('roleSelect');
const loginBtn = document.getElementById('loginBtn');
const navBtns = document.querySelectorAll('.nav-btn');
let currentRole = null;
const correctPassword = "admin123";

// Home Section
const showContact = document.getElementById('showContact');
const showAbout = document.getElementById('showAbout');
const homeExtraContent = document.getElementById('homeExtraContent');

// Logout
const logoutBtn = document.getElementById('logoutBtn');

// Tasks Section
const tasksEmployee = document.getElementById('tasksEmployee');
const completedFormsSpan = document.getElementById('completedForms');
const remainingFormsSpan = document.getElementById('remainingForms');
const dailyProgressBar = document.getElementById('dailyProgressBar');
const weeklyProgressBar = document.getElementById('weeklyProgressBar');
const trackerTableBody = document.getElementById('trackerTableBody');
const weeklyFormsCountSpan = document.getElementById('weeklyFormsCount');
const qcNoticeDiv = document.getElementById('qcNotice');
const taskForm = document.getElementById('taskForm');

// Employee Section
const addEmployeeBtn = document.getElementById('addEmployeeBtn');
const employeesTableBody = document.querySelector('#employeesTable tbody');
const employeeModal = document.getElementById('employeeModal');
const employeeForm = document.getElementById('employeeForm');
const modalTitle = document.getElementById('modalTitle');
const cancelBtn = document.getElementById('cancelBtn');

// Reports Section
const totalWeeklyFormsSpan = document.getElementById('totalWeeklyForms');
const avgDailyFormsSpan = document.getElementById('avgDailyForms');
const weeklyFormProgressBar = document.getElementById('weeklyFormProgressBar');
const employeePerformanceTableBody = document.querySelector('#employeePerformanceTable tbody');

// ----------------------
// State Variables
let dailyCompletedForms = 0;
let weeklyCompletedForms = 0;
const weeklyTarget = 250;
let employeeData = [];

// ----------------------
// LOGIN LOGIC
loginBtn.addEventListener('click', () => {
    if (!roleSelect.value) { alert('Please select a role!'); return; }
    const enteredPassword = document.getElementById('passwordInput').value.trim();
    if (enteredPassword !== correctPassword) { alert("❌ Incorrect password!"); return; }
    currentRole = roleSelect.value;
    loginPage.classList.add('hidden');
    mainApp.classList.remove('hidden');
    showSection('homeSection');
});

// ----------------------
// NAVIGATION LOGIC
navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        navBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (btn.id === 'tasksBtn') { showSection('tasksSection'); showTasksContentForRole(); }
        else if (btn.id === 'employeesBtn') { showSection('employeesSection'); renderEmployeesTable(); }
        else if (btn.id === 'homeBtn') { showSection('homeSection'); homeExtraContent.innerHTML=''; }
        else if (btn.id === 'reportsBtn') { showSection('reportsSection'); updateReports(); }
    });
});

function showSection(id) {
    document.querySelectorAll('section').forEach(s => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
}

// HOME: Contact & About
showContact.addEventListener('click', () => {
    homeExtraContent.innerHTML = `
        <h3>Contact Us</h3>
        <p>📞 Phone: 8000156967</p>
        <p>📧 Email: trackerpro@gmail.com</p>
    `;
});

showAbout.addEventListener('click', () => {
    homeExtraContent.innerHTML = `
        <h3>About FormTrack Pro</h3>
        <p>FormTrack Pro is a startup company specializing in efficient form tracking and management. We streamline data entry and task monitoring for productivity and accuracy.</p>
    `;
});


// ----------------------
// LOGOUT
logoutBtn.addEventListener('click', () => {
    if(confirm("Are you sure you want to logout?")) {
        mainApp.classList.add('hidden');
        loginPage.classList.remove('hidden');
        roleSelect.value = "";
        document.getElementById('passwordInput').value = "";
    }
});

// ----------------------
// TASKS LOGIC
function showTasksContentForRole() {
    if (currentRole === 'employee') tasksEmployee.classList.remove('hidden');
    else tasksEmployee.classList.add('hidden');
}

taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    dailyCompletedForms++;
    weeklyCompletedForms++;
    const remaining = 50 - dailyCompletedForms;

    completedFormsSpan.textContent = dailyCompletedForms;
    remainingFormsSpan.textContent = remaining >= 0 ? remaining : 0;

    const dailyPercent = Math.min((dailyCompletedForms / 50) * 100, 100);
    const weeklyPercent = Math.min((weeklyCompletedForms / weeklyTarget) * 100, 100);

    dailyProgressBar.style.width = dailyPercent + '%';
    weeklyProgressBar.style.width = weeklyPercent + '%';
    weeklyFormsCountSpan.textContent = weeklyCompletedForms;

    // QC Notice
    qcNoticeDiv.textContent = dailyCompletedForms >= 50 ? "✅ Daily target completed!" : "";

    // Add to tracker
    const today = new Date().toLocaleDateString();
    const newRow = trackerTableBody.insertRow();
    newRow.insertCell(0).textContent = today;
    newRow.insertCell(1).textContent = 1;
    newRow.insertCell(2).textContent = dailyCompletedForms >= 50 ? "Completed" : "Pending";

    taskForm.reset();
});

// ----------------------
// EMPLOYEE MANAGEMENT
addEmployeeBtn.addEventListener('click', () => {
    modalTitle.textContent = "Add Employee";
    employeeForm.reset();
    employeeModal.style.display = 'block';
});

cancelBtn.addEventListener('click', () => employeeModal.style.display = 'none');

employeeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emp = {
        name: document.getElementById('empName').value,
        role: document.getElementById('empRole').value,
        email: document.getElementById('empEmail').value,
        phone: document.getElementById('empPhone').value
    };
    employeeData.push(emp);
    employeeModal.style.display = 'none';
    renderEmployeesTable();
});

function renderEmployeesTable() {
    employeesTableBody.innerHTML = '';
    employeeData.forEach((emp, index) => {
        const row = employeesTableBody.insertRow();
        row.insertCell(0).textContent = emp.name;
        row.insertCell(1).textContent = emp.role;
        row.insertCell(2).textContent = emp.email;
        row.insertCell(3).textContent = emp.phone;
        const actionCell = row.insertCell(4);
        const delBtn = document.createElement('button');
        delBtn.textContent = "Delete";
        delBtn.style.background = "#ff4d4d";
        delBtn.style.color = "#fff";
        delBtn.style.padding = "4px 8px";
        delBtn.style.border = "none";
        delBtn.style.cursor = "pointer";
        delBtn.addEventListener('click', () => {
            employeeData.splice(index, 1);
            renderEmployeesTable();
        });
        actionCell.appendChild(delBtn);
    });
}

// ----------------------
// REPORTS & ANALYTICS
function updateReports() {
    totalWeeklyFormsSpan.textContent = weeklyCompletedForms;
    avgDailyFormsSpan.textContent = Math.round(weeklyCompletedForms / 7);
    weeklyFormProgressBar.style.width = Math.min((weeklyCompletedForms / weeklyTarget) * 100, 100) + '%';

    employeePerformanceTableBody.innerHTML = '';
    employeeData.forEach(emp => {
        const row = employeePerformanceTableBody.insertRow();
        row.insertCell(0).textContent = emp.name;
        row.insertCell(1).textContent = emp.role;
        row.insertCell(2).textContent = Math.floor(Math.random() * 50); // Mock forms completed
    });
}
// Show/Hide password hint
document.getElementById("showHintLink").addEventListener("click", function(e) {
  e.preventDefault(); // stop page from jumping
  const hint = document.getElementById("passwordHint");
  if (hint.classList.contains("hidden")) {
    hint.classList.remove("hidden");
    this.textContent = "Hide Hint";
  } else {
    hint.classList.add("hidden");
    this.textContent = "Show Hint";
  }
});

