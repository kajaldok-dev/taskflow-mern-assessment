
import React from "react";
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  LayoutDashboard, ListTodo, CalendarDays, Plus, Trash2,
  CheckCircle, Clock, Pencil, X, Save
} from "lucide-react";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState("Dashboard");

  const loadTasks = async () => {
    try {
      const response = await axios.get(API);
      setTasks(response.data);
      setMessage("");
    } catch {
      setMessage("Cannot connect to the backend. Start the backend and check MongoDB.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = tasks.length - completed;

  const visibleTasks = useMemo(
    () => filter === "All"
      ? tasks
      : tasks.filter((task) => task.status === filter),
    [tasks, filter]
  );

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setEditingId(null);
  };

  const submitTask = async (event) => {
    event.preventDefault();

    if (!title.trim()) {
      setMessage("Please enter a task title.");
      return;
    }

    try {
      if (editingId) {
        await axios.put(`${API}/${editingId}`, { title, description });
      } else {
        await axios.post(API, { title, description });
      }

      resetForm();
      setMessage("");
      await loadTasks();
    } catch {
      setMessage("Task could not be saved. Please check the backend.");
    }
  };

  const editTask = (task) => {
    setEditingId(task._id);
    setTitle(task.title);
    setDescription(task.description || "");
    setActivePage("Dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleTask = async (task) => {
    try {
      await axios.put(`${API}/${task._id}`, {
        status: task.status === "Pending" ? "Completed" : "Pending"
      });
      await loadTasks();
    } catch {
      setMessage("Could not update task status.");
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      await loadTasks();
    } catch {
      setMessage("Could not delete task.");
    }
  };

  const openPage = (page) => {
    setActivePage(page);
    setMessage("");
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">T</span>
          <span>TaskFlow</span>
        </div>

        <div
          className={`nav-item ${activePage === "Dashboard" ? "active" : ""}`}
          onClick={() => openPage("Dashboard")}
        >
          <LayoutDashboard size={19} /> Dashboard
        </div>

        <div
          className={`nav-item ${activePage === "My Tasks" ? "active" : ""}`}
          onClick={() => openPage("My Tasks")}
        >
          <ListTodo size={19} /> My Tasks
        </div>

        <div
          className={`nav-item ${activePage === "Overview" ? "active" : ""}`}
          onClick={() => openPage("Overview")}
        >
          <CalendarDays size={19} /> Overview
        </div>

        <div className="side-note">
          Plan your day.<br />Complete your goals.
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">WORKSPACE</p>
            <h1>
              {activePage === "Dashboard"
                ? "Task Dashboard"
                : activePage}
            </h1>
            <p className="subheading">
              {activePage === "Dashboard"
                ? "Manage your daily work efficiently."
                : activePage === "My Tasks"
                ? "View and manage all your tasks."
                : "Check your task progress and summary."}
            </p>
          </div>
          <div className="avatar">K</div>
        </header>

        {message && <div className="notice">{message}</div>}

        {activePage === "Dashboard" && (
          <>
            <section className="stats-grid">
              <article className="stat-card">
                <div className="stat-icon purple"><ListTodo /></div>
                <p>Total Tasks</p>
                <strong>{tasks.length}</strong>
              </article>

              <article className="stat-card">
                <div className="stat-icon orange"><Clock /></div>
                <p>Pending Tasks</p>
                <strong>{pending}</strong>
              </article>

              <article className="stat-card">
                <div className="stat-icon green"><CheckCircle /></div>
                <p>Completed Tasks</p>
                <strong>{completed}</strong>
              </article>
            </section>

            <section className="panel">
              <div className="section-title">
                <div>
                  <p className="eyebrow">TASK PLANNER</p>
                  <h2>{editingId ? "Edit Task" : "Add New Task"}</h2>
                </div>
              </div>

              <form className="task-form" onSubmit={submitTask}>
                <label>
                  Task title
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Prepare project report"
                    maxLength="120"
                    required
                  />
                </label>

                <label>
                  Description
                  <input
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Add a short description"
                  />
                </label>

                <div className="form-actions">
                  <button className="primary-btn" type="submit">
                    {editingId ? <Save size={17} /> : <Plus size={17} />}
                    {editingId ? "Save Changes" : "Add Task"}
                  </button>

                  {editingId && (
                    <button
                      className="secondary-btn"
                      type="button"
                      onClick={resetForm}
                    >
                      <X size={17} /> Cancel
                    </button>
                  )}
                </div>
              </form>
            </section>
          </>
        )}

        {activePage === "Overview" && (
          <>
            <section className="stats-grid">
              <article className="stat-card">
                <div className="stat-icon purple"><ListTodo /></div>
                <p>Total Tasks</p>
                <strong>{tasks.length}</strong>
              </article>

              <article className="stat-card">
                <div className="stat-icon orange"><Clock /></div>
                <p>Pending Tasks</p>
                <strong>{pending}</strong>
              </article>

              <article className="stat-card">
                <div className="stat-icon green"><CheckCircle /></div>
                <p>Completed Tasks</p>
                <strong>{completed}</strong>
              </article>
            </section>

            <section className="panel">
              <p className="eyebrow">TASK PROGRESS</p>
              <h2>Overall Progress</h2>
              <p>
                {tasks.length === 0
                  ? "No tasks available yet."
                  : `${Math.round((completed / tasks.length) * 100)}% of your tasks completed.`}
              </p>
              <progress
                value={completed}
                max={tasks.length || 1}
                style={{ width: "100%" }}
              />
            </section>
          </>
        )}

        {(activePage === "Dashboard" || activePage === "My Tasks") && (
          <section className="panel">
            <div className="list-header">
              <div>
                <p className="eyebrow">YOUR WORK</p>
                <h2>My Tasks</h2>
              </div>

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                aria-label="Filter tasks"
              >
                <option>All</option>
                <option>Pending</option>
                <option>Completed</option>
              </select>
            </div>

            {loading ? (
              <p className="empty-state">Loading tasks...</p>
            ) : visibleTasks.length === 0 ? (
              <p className="empty-state">
                No tasks found. Add your first task!
              </p>
            ) : (
              <div className="task-list">
                {visibleTasks.map((task) => (
                  <article className="task-row" key={task._id}>
                    <div className="task-info">
                      <h3>{task.title}</h3>
                      <p>{task.description || "No description"}</p>
                      <span className={`status ${task.status.toLowerCase()}`}>
                        {task.status}
                      </span>
                    </div>

                    <div className="task-actions">
                      <button
                        className="complete-btn"
                        onClick={() => toggleTask(task)}
                      >
                        {task.status === "Pending" ? "Complete" : "Reopen"}
                      </button>

                      <button
                        className="icon-btn"
                        title="Edit task"
                        aria-label="Edit task"
                        onClick={() => editTask(task)}
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        className="icon-btn danger"
                        title="Delete task"
                        aria-label="Delete task"
                        onClick={() => deleteTask(task._id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        <footer>TaskFlow · MERN Task Management Application</footer>
      </main>
    </div>
  );
}
