import { useState, useEffect, useRef } from 'react';
import Task from './Task';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [newTask, setNewTask] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [sortOption, setSortOption] = useState('newest');
  const inputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    const trimmed = newTask.trim();
    if (!trimmed) {
      alert("⚠️ Please enter a valid task. Empty tasks are not allowed!");
      return;
    }

    const newTaskObj = {
      id: Date.now().toString(),
      text: trimmed,
      done: false,
      createdAt: new Date().toISOString(),
      priority: priority,
    };

    setTasks([newTaskObj, ...tasks]);
    setNewTask('');
    setPriority('Medium');
    inputRef.current?.focus();
  };
 


  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortOption === 'newest') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    } else if (sortOption === 'oldest') {
      return new Date(a.createdAt) - new Date(b.createdAt);
    } else if (sortOption === 'highPriority') {
      const priorityOrder = { High: 1, Medium: 2, Low: 3 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    } else {
      return 0;
    }
  });

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <div className="input-container">
        <input
          ref={inputRef}
          type="text"
          placeholder="Add a task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="High">High Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="Low">Low Priority</option>
        </select>
        <button onClick={addTask}>Add</button>
      </div>

      <div className="sort-container">
        <label>Sort by:</label>
        <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="highPriority">High Priority First</option>
        </select>
      </div>

      {sortedTasks.length === 0 && <p>No tasks yet!</p>}

      <ul>
        {sortedTasks.map((task) => (
          <li key={task.id}>
            <Task
              task={task}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
              editTask={editTask}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
