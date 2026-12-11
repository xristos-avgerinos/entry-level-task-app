function TaskList({ tasks }) {
  if (tasks.length === 0) {
    return <p className="text-muted">No tasks yet. Add one using the form.</p>;
  }

  return (
    <ul className="list-group shadow-sm">
      {tasks.map((task) => (
        <li key={task.id} className="list-group-item py-3">
          <h3 className="h6 mb-1">{task.title}</h3>
          {task.description && (
            <p className="mb-0 text-muted task-description">{task.description}</p>
          )}
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
