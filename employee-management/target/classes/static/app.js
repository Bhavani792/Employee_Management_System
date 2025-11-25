// app.js
// Simple frontend JS to call the backend APIs (assumes same origin)
document.addEventListener('DOMContentLoaded', () => {
  fetchEmployees();

  const form = document.getElementById('employeeForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('empId').value;
    const payload = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      department: document.getElementById('department').value,
      designation: document.getElementById('designation').value,
      salary: Number(document.getElementById('salary').value || 0)
    };

    if (!payload.name || !payload.email) {
      alert('Name and Email are required');
      return;
    }

    try {
      if (id) {
        // update
        const res = await fetch('/employees/' + id, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error('Update failed');
      } else {
        // create
        const res = await fetch('/employees', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error('Create failed');
      }
      resetForm();
      fetchEmployees();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  });

  document.getElementById('resetBtn').addEventListener('click', resetForm);
});

async function fetchEmployees() {
  try {
    const res = await fetch('/employees');
    if (!res.ok) throw new Error('Failed to load');
    const list = await res.json();
    const tbody = document.querySelector('#employeesTable tbody');
    tbody.innerHTML = '';
    if (!list || list.length === 0) {
      document.getElementById('empty').style.display = 'block';
      document.getElementById('employeesTable').style.display = 'none';
      return;
    }
    document.getElementById('empty').style.display = 'none';
    document.getElementById('employeesTable').style.display = 'table';

    list.forEach(emp => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${emp.id}</td>
        <td>${escapeHtml(emp.name)}</td>
        <td>${escapeHtml(emp.department || '')}</td>
        <td>${escapeHtml(emp.designation || '')}</td>
        <td>${emp.salary || ''}</td>
        <td>
          <button class="btn btn-sm btn-primary me-1" onclick="editEmployee(${emp.id})">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteEmployee(${emp.id})">Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
    alert('Could not fetch employees. Make sure backend is running.');
  }
}

function resetForm() {
  document.getElementById('empId').value = '';
  document.getElementById('name').value = '';
  document.getElementById('email').value = '';
  document.getElementById('phone').value = '';
  document.getElementById('department').value = '';
  document.getElementById('designation').value = '';
  document.getElementById('salary').value = '';
  document.getElementById('saveBtn').textContent = 'Save Employee';
}

async function editEmployee(id) {
  try {
    const res = await fetch('/employees/' + id);
    if (!res.ok) throw new Error('Employee not found');
    const emp = await res.json();
    document.getElementById('empId').value = emp.id;
    document.getElementById('name').value = emp.name;
    document.getElementById('email').value = emp.email;
    document.getElementById('phone').value = emp.phone;
    document.getElementById('department').value = emp.department;
    document.getElementById('designation').value = emp.designation;
    document.getElementById('salary').value = emp.salary;
    document.getElementById('saveBtn').textContent = 'Update Employee';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (err) {
    alert('Error loading employee: ' + err.message);
  }
}

async function deleteEmployee(id) {
  if (!confirm('Delete employee #' + id + '?')) return;
  try {
    const res = await fetch('/employees/' + id, { method: 'DELETE' });
    if (!res.ok) throw new Error('Delete failed');
    fetchEmployees();
  } catch (err) {
    alert('Error: ' + err.message);
  }
}

function escapeHtml(text) {
  if (!text) return '';
  return text.replace(/[&<>\"]/g, function(m) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[m]); });
}