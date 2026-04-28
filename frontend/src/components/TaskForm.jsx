import { useState } from 'react';

export default function TaskForm({ onAdd, theme }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');

  const handleSubmit = () => {
    if (!title.trim()) return;
    onAdd({ title, description, priority });
    setTitle('');
    setDescription('');
    setPriority('medium');
  };

  const inputStyle = {
    padding: '8px 12px', borderRadius: '6px',
    border: `1px solid ${theme.border}`,
    background: theme.inputBg, color: theme.text,
    fontSize: '14px', outline: 'none',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <input placeholder="Task title *" value={title} onChange={e => setTitle(e.target.value)} style={inputStyle} />
      <input placeholder="Description (optional)" value={description} onChange={e => setDescription(e.target.value)} style={inputStyle} />
      <select value={priority} onChange={e => setPriority(e.target.value)} style={inputStyle}>
        <option value="low">🟢 Low</option>
        <option value="medium">🟡 Medium</option>
        <option value="high">🔴 High</option>
      </select>
      <button onClick={handleSubmit} style={{ padding: '10px', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: 500 }}>
        Add Task
      </button>
    </div>
  );
}