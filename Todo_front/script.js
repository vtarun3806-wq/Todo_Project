const API_BASE = "http://localhost:8080";

async function login() {
  const email = document.getElementById("email")?.value;
  const password = document.getElementById("password")?.value;

  if (!email || !password) {
    alert("Please enter email and password");
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      throw new Error("Invalid Credentials");
    }

    const data = await response.json();
    localStorage.setItem("token", data.token);
    alert("Login Successful");
    window.location.href = "todos.html";
  } catch (error) {
    alert(error.message || "Invalid Credentials");
  }
}

async function register() {
  const email = document.getElementById("email")?.value;
  const password = document.getElementById("password")?.value;

  if (!email || !password) {
    alert("Please enter email and password");
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await response.text();
    if (!response.ok) {
      throw new Error(data);
    }

    alert(data || "Registration Successful");
    window.location.href = "login.html";
  } catch (error) {
    alert(error.message || "Registration Failed");
  }
}

async function fetchTodos() {
  const token = localStorage.getItem("token");
  const listElement = document.getElementById("todos-list");

  if (!listElement) return;

  if (!token) {
    window.location.href = "login.html";
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/api/todo/all`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error("Failed to fetch todos");
    }

    const todos = await response.json();
    renderTodos(todos);
  } catch (error) {
    console.error(error);
    if (listElement) {
      listElement.innerHTML = `<p id="empty-message">Failed to load todos. Please login again.</p>`;
    }
  }
}

function renderTodos(todos) {
  const listElement = document.getElementById("todos-list");
  if (!listElement) return;

  if (!todos || todos.length === 0) {
    listElement.innerHTML = `<p id="empty-message">No todos found. Add one above!</p>`;
    return;
  }

  listElement.innerHTML = todos
    .map(
      (todo) => `
        <div class="todo-card">
            <input 
                type="checkbox" 
                class="todo-checkbox" 
                ${todo.isCompleted ? "checked" : ""} 
                onchange="toggleStatus(${todo.id})"
            />
            <div style="flex-grow: 1;">
                <span style="font-weight: 600; text-decoration: ${todo.isCompleted ? "line-through" : "none"};">
                    ${todo.title}
                </span>
                ${todo.description ? `<p style="font-size: 0.85rem; color: #64748b; margin-top: 0.25rem;">${todo.description}</p>` : ""}
            </div>
            <button onclick="deleteTodo(${todo.id})">Delete</button>
        </div>
    `
    )
    .join("");
}

async function createTodo() {
  const token = localStorage.getItem("token");
  const title = document.getElementById("title")?.value;
  const description = document.getElementById("description")?.value;
  const isCompleted = document.getElementById("isCompleted")?.checked || false;

  if (!title) {
    alert("Please enter a title");
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/api/todo/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        title,
        description,
        isCompleted
      })
    });

    if (!response.ok) {
      throw new Error("Failed to create todo");
    }

    alert("Todo Created");
    if (document.getElementById("title")) document.getElementById("title").value = "";
    if (document.getElementById("description")) document.getElementById("description").value = "";
    if (document.getElementById("isCompleted")) document.getElementById("isCompleted").checked = false;
    fetchTodos();
  } catch (error) {
    alert(error.message);
  }
}

async function toggleStatus(id) {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE}/api/todo/update/${id}/status`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error("Failed to update status");
    }

    fetchTodos();
  } catch (error) {
    alert(error.message);
  }
}

async function deleteTodo(id) {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE}/api/todo/delete/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error("Failed to delete todo");
    }

    alert("Deleted");
    fetchTodos();
  } catch (error) {
    alert(error.message);
  }
}

function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}

if (window.location.pathname.endsWith("todos.html") || window.location.pathname.endsWith("/")) {
  document.addEventListener("DOMContentLoaded", fetchTodos);
}
