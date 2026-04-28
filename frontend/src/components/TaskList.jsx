import TaskItem from './TaskItem';

export default function TaskList({ tasks, onToggle, onDelete, theme }) {
  if (tasks.length === 0) return (
    <p style={{ color: theme.subtext }}>No tasks here.</p>
  );

  return (
    <div>
      {tasks.map(task => (
        <TaskItem key={task._id} task={task} onToggle={onToggle} onDelete={onDelete} theme={theme} />
      ))}
    </div>
  );
}