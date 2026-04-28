import { useState, useEffect } from 'react';
import axios from 'axios';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

const API = 'http://localhost:5000/api/tasks';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [darkMode, setDarkMode] = useState(false);

  const theme = {
    bg: darkMode ? '#0f172a' : '#f8fafc',
    card: darkMode ? '#1e293b' : '#ffffff',
    text: darkMode ? '#f1f5f9' : '#111827',
    subtext: darkMode ? '#94a3b8' : '#6b7280',
    border: darkMode ? '#334155' : '#e5e7eb',
    inputBg: darkMode ? '#0f172a' : '#ffffff',
    filterActive: '#4f46e5',
    filterInactive: darkMode ? '#1e293b' : '#e5e7eb',
    filterInactiveText: darkMode ? '#94a3b8' : '#111827',
  };

  useEffect(() => { fetchTasks(); }, []);

  useEffect(() => {
    document.body.style.background = darkMode ? '#0f172a' : '#f8fafc';
  }, [darkMode]);

  const fetchTasks = async () => {
    try {
      const { data } = await axios.get(API);
      setTasks(data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
    }
  };

  const addTask = async (taskData) => {
    try {
      const { data } = await axios.post(API, taskData);
      setTasks(prev => [data, ...prev]);
    } catch (err) {
      console.error('Error adding task:', err);
    }
  };

  const toggleTask = async (id, completed) => {
    const { data } = await axios.patch(`${API}/${id}`, { completed: !completed });
    setTasks(prev => prev.map(t => t._id === id ? data : t));
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    setTasks(prev => prev.filter(t => t._id !== id));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  return (
    <div style={{
      maxWidth: '600px', margin: '40px auto',
      fontFamily: 'sans-serif', padding: '0 16px',
      color: theme.text, transition: 'all 0.3s'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ margin: 0, fontSize: '24px', color: darkMode ? '#f1f5f9' : '#000000' }}>
  📝 Task Manager
</h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            padding: '8px 16px', borderRadius: '8px', border: 'none',
            cursor: 'pointer', fontSize: '18px',
            background: darkMode ? '#334155' : '#e5e7eb',
          }}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>

      <TaskForm onAdd={addTask} theme={theme} />

      <div style={{ margin: '16px 0', display: 'flex', gap: '8px' }}>
        {['all', 'active', 'completed'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '6px 14px', borderRadius: '6px', border: 'none',
              cursor: 'pointer', fontWeight: 500,
              background: filter === f ? theme.filterActive : theme.filterInactive,
              color: filter === f ? '#fff' : theme.filterInactiveText,
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <TaskList tasks={filteredTasks} onToggle={toggleTask} onDelete={deleteTask} theme={theme} />
    </div>
  );
}