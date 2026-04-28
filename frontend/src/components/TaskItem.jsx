const priorityColor = { low: '#22c55e', medium: '#eab308', high: '#ef4444' };

export default function TaskItem({ task, onToggle, onDelete, theme }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '12px 14px', borderRadius: '8px',
      background: theme.card, border: `1px solid ${theme.border}`,
      marginBottom: '8px', opacity: task.completed ? 0.6 : 1,
      transition: 'all 0.3s'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task._id, task.completed)}
          style={{ width: '16px', height: '16px', cursor: 'pointer', accentColor: '#4f46e5' }}
        />
        <div>
          <p style={{
            margin: 0, fontWeight: 500, color: theme.text,
            textDecoration: task.completed ? 'line-through' : 'none'
          }}>
            {task.title}
            <span style={{
              marginLeft: '8px', fontSize: '11px', padding: '2px 7px',
              borderRadius: '999px', background: priorityColor[task.priority], color: '#fff'
            }}>
              {task.priority}
            </span>
          </p>
          {task.description && (
            <p style={{ margin: 0, fontSize: '13px', color: theme.subtext }}>{task.description}</p>
          )}
        </div>
      </div>
      <button
        onClick={() => onDelete(task._id)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }}
      >
        🗑️
      </button>
    </div>
  );
}