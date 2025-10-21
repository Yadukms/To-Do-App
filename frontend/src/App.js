import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'; // Don't forget to create this CSS file!

// Your backend server is running on port 5000
const API_URL = 'http://localhost:5000/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // 1. Fetch and Display all tasks (Runs on component load)
  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // 2. Add a new task (POST)
  const handleAddTask = async e => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    try {
      await axios.post(API_URL, { title: newTaskTitle });
      setNewTaskTitle('');
      fetchTasks(); // Refresh the list after adding
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  // 3. Mark a task as complete/incomplete (PATCH)
  const handleToggleComplete = async (id, currentCompleted) => {
    try {
      await axios.patch(`${API_URL}/${id}`, { completed: !currentCompleted });
      fetchTasks(); // Refresh the list after update
    } catch (error) {
      console.error('Error toggling task completion:', error);
    }
  };

  // 4. Delete a task (DELETE)
  const handleDeleteTask = async id => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTasks(); // Refresh the list after deletion
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  return (
    <div className="todo-container">
      <h1>Simple Task Manager</h1>

      {/* Add New Task UI */}
      <form onSubmit={handleAddTask} className="task-form">
        <input
          type="text"
          value={newTaskTitle}
          onChange={e => setNewTaskTitle(e.target.value)}
          placeholder="Enter a new task..."
        />
        <button type="submit">Add Task</button>
      </form>

      {/* Display All Tasks UI */}
      <div className="task-list">
        {tasks.map(task => (
          <div
            key={task._id}
            className={`task-item ${task.completed ? 'completed' : ''}`}
          >
            <span
              className="task-title"
              style={{
                textDecoration: task.completed ? 'line-through' : 'none',
              }}
            >
              {task.title}
            </span>

            <div className="task-actions">
              {/* Mark as Complete/Incomplete UI */}
              <button
                onClick={() => handleToggleComplete(task._id, task.completed)}
                className={task.completed ? 'btn-incomplete' : 'btn-complete'}
              >
                {task.completed ? 'Mark Incomplete' : 'Mark Complete'}
              </button>

              {/* Delete Task UI */}
              <button
                onClick={() => handleDeleteTask(task._id)}
                className="btn-delete"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      {tasks.length === 0 && <p>No tasks yet! Add one above.</p>}
    </div>
  );
}

export default App;
