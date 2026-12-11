import { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

const API_URL = 'http://localhost:8080/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Could not load tasks');
        return res.json();
      })
      .then((data) => setTasks([...data].sort((a, b) => b.id - a.id)))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const addTask = async (task) => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task),
    });

    if (!res.ok) {
      throw new Error('Could not save the task');
    }

    const saved = await res.json();
    setTasks((prev) => [saved, ...prev]);
  };

  return (
    <>
      <nav className="navbar navbar-dark bg-primary mb-4">
        <div className="container">
          <span className="navbar-brand mb-0 h1">Task Manager</span>
        </div>
      </nav>

      <main className="container pb-5">
        <div className="row g-4">
          <div className="col-lg-5">
            <TaskForm onAdd={addTask} />
          </div>

          <div className="col-lg-7">
            <h2 className="h5 mb-3">
              Tasks <span className="badge bg-secondary">{tasks.length}</span>
            </h2>

            {loading && <p className="text-muted">Loading...</p>}
            {error && <div className="alert alert-danger">{error}</div>}
            {!loading && !error && <TaskList tasks={tasks} />}
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
