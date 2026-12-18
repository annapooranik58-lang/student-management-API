const API = "http://localhost:5000/api/students";
const pages = ["dashboard", "add", "students", "about"];
let students = [];

function showPage(name) {
  pages.forEach(p => document.getElementById(p + "Page").classList.toggle("active-page", p === name));
  document.querySelectorAll(".nav-link").forEach(b => b.classList.toggle("active", b.dataset.page === name));
  if (name === "students" || name === "dashboard") loadStudents();
}
document.querySelectorAll("[data-page]").forEach(b => b.addEventListener("click", () => showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => showPage(b.dataset.go)));
document.getElementById("heroAdd").addEventListener("click", () => showPage("add"));
document.getElementById("listAdd").addEventListener("click", () => showPage("add"));

async function loadStudents() {
  try {
    const response = await fetch(API);
    if (!response.ok) throw new Error("API request failed");
    students = await response.json();
    document.getElementById("apiStatus").textContent = "● API connected";
    document.getElementById("apiStatus").className = "status online";
    renderStudents(students);
    updateStats(students);
  } catch (error) {
    document.getElementById("apiStatus").textContent = "● API not connected";
    document.getElementById("apiStatus").className = "status offline";
    document.getElementById("studentTable").innerHTML = '<tr><td colspan="7" class="empty-state">Backend is not running yet. Follow the README setup steps to connect the API.</td></tr>';
    document.getElementById("recentStudents").textContent = "Start the backend server to load student records.";
  }
}
function updateStats(data) {
  document.getElementById("totalStudents").textContent = data.length;
  document.getElementById("totalDepartments").textContent = new Set(data.map(s => s.department)).size;
  document.getElementById("totalCourses").textContent = new Set(data.map(s => s.course)).size;
}
function renderStudents(data) {
  const tbody = document.getElementById("studentTable");
  if (!data.length) tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No students found. Add a student to get started.</td></tr>';
  else tbody.innerHTML = data.map(s => `<tr>
    <td>${escapeHTML(s.student_code)}</td><td>${escapeHTML(s.name)}</td><td>${escapeHTML(s.email)}</td>
    <td>${escapeHTML(s.department)}</td><td>${escapeHTML(s.year)}</td><td>${escapeHTML(s.course)}</td>
    <td><button class="action-btn edit-btn" data-edit="${s.id}">Edit</button><button class="action-btn delete-btn" data-delete="${s.id}">Delete</button></td>
  </tr>`).join("");
  tbody.querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () => editStudent(Number(b.dataset.edit))));
  tbody.querySelectorAll("[data-delete]").forEach(b => b.addEventListener("click", () => deleteStudent(Number(b.dataset.delete))));
  const recent = document.getElementById("recentStudents");
  recent.innerHTML = data.length ? data.slice(-4).reverse().map(s => `<div class="recent-row">${escapeHTML(s.name)} <span>${escapeHTML(s.department)} · ${escapeHTML(s.student_code)}</span></div>`).join("") : "No student records yet. Add your first student.";
}
function escapeHTML(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

document.getElementById("studentForm").addEventListener("submit", async e => {
  e.preventDefault();
  const id = document.getElementById("studentDbId").value;
  const payload = {
    student_code: document.getElementById("studentCode").value.trim(),
    name: document.getElementById("studentName").value.trim(),
    email: document.getElementById("email").value.trim(),
    department: document.getElementById("department").value,
    year: document.getElementById("year").value,
    course: document.getElementById("course").value.trim()
  };
  try {
    const response = await fetch(id ? `${API}/${id}` : API, {
      method: id ? "PUT" : "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not save student");
    document.getElementById("formMessage").textContent = id ? "Student details updated successfully." : "Student registered successfully.";
    resetForm();
    await loadStudents();
    setTimeout(() => showPage("students"), 700);
  } catch (err) {
    document.getElementById("formMessage").textContent = err.message + " — check that backend and MySQL are running.";
  }
});
function editStudent(id) {
  const s = students.find(x => Number(x.id) === id);
  if (!s) return;
  document.getElementById("studentDbId").value = s.id;
  document.getElementById("studentCode").value = s.student_code;
  document.getElementById("studentName").value = s.name;
  document.getElementById("email").value = s.email;
  document.getElementById("department").value = s.department;
  document.getElementById("year").value = s.year;
  document.getElementById("course").value = s.course;
  document.getElementById("formTitle").textContent = "Update Student";
  document.getElementById("saveBtn").textContent = "✓ Save Changes";
  document.getElementById("formMessage").textContent = "";
  showPage("add");
}
async function deleteStudent(id) {
  if (!confirm("Are you sure you want to delete this student?")) return;
  try {
    const response = await fetch(`${API}/${id}`, {method:"DELETE"});
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Delete failed");
    await loadStudents();
  } catch (err) { alert(err.message); }
}
function resetForm() {
  document.getElementById("studentForm").reset();
  document.getElementById("studentDbId").value = "";
  document.getElementById("formTitle").textContent = "Add New Student";
  document.getElementById("saveBtn").textContent = "✓ Register Student";
}
document.getElementById("clearForm").addEventListener("click", () => {
  setTimeout(() => { resetForm(); document.getElementById("formMessage").textContent = ""; }, 0);
});
document.getElementById("searchBtn").addEventListener("click", filterStudents);
document.getElementById("searchInput").addEventListener("input", filterStudents);
function filterStudents() {
  const q = document.getElementById("searchInput").value.toLowerCase().trim();
  renderStudents(students.filter(s => [s.student_code,s.name,s.email,s.department,s.course].some(v => String(v).toLowerCase().includes(q))));
}
loadStudents();
