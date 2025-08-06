const courses = [
  {
    id: 1,
    content: 'Learn Javascript Session 01',
    dueDate: '2023-04-17',
    status: 'Pending',
    assignedTo: 'Anh Bách',
  },
  {
    id: 2,
    content: 'Learn Javascript Session 2',
    dueDate: '2023-04-17',
    status: 'Pending',
    assignedTo: 'Lâm th`',
  },
  {
    id: 3,
    content: 'Learn CSS Session 1',
    dueDate: '2023-04-17',
    status: 'Pending',
    assignedTo: 'Hiếu Ci ớt ớt',
  },
];

if (!localStorage.getItem("tasks")) {
  localStorage.setItem("tasks", JSON.stringify(courses));
}

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  const tbody = document.querySelector("tbody");
  tbody.innerHTML = "";

  tasks.forEach((task, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${task.content}</td>
      <td>${task.dueDate}</td>
      <td>${task.status}</td>
      <td>${task.assignedTo}</td>
      <td>
        <button onclick="editTask(${task.id})">Sửa</button>
        <button onclick="deleteTask(${task.id})">Xóa</button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

renderTasks(); 

