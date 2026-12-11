import { useEffect, useState } from 'react';
import './App.css';

const STATUS_LABELS = { new: 'Новая', in_progress: 'В работе', done: 'Выполнена' };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const res = await fetch('/tasks');
      setTasks(await res.json());
      setError('');
    } catch {
      setError('Не удалось загрузить задачи. Проверь, что сервер запущен.');
    }
  };

  useEffect(() => { load(); }, []);

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await fetch('/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description }),
    });
    setTitle('');
    setDescription('');
    load();
  };

  const changeStatus = async (id, status) => {
    await fetch(`/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    load();
  };

  const removeTask = async (id) => {
    await fetch(`/tasks/${id}`, { method: 'DELETE' });
    load();
  };

  const count = (status) => tasks.filter((t) => t.status === status).length;

  return (
    <div className="page">
      <h1>Задачи</h1>
      {error && <p className="error" role="alert">{error}</p>}

      <form className="add" onSubmit={addTask}>
        <input
          aria-label="Название"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Название"
        />
        <input
          aria-label="Описание"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Описание"
        />
        <button type="submit" className="btn-add">Добавить задачу</button>
      </form>

      <div className="table-wrap">
        <table className="tasks">
          <thead>
            <tr>
              <th className="col-id">ID</th>
              <th>Название</th>
              <th>Описание</th>
              <th>Статус</th>
              <th>Создана</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 && (
              <tr>
                <td colSpan="6" className="empty">Задач пока нет. Добавь первую в форме выше.</td>
              </tr>
            )}
            {tasks.map((t) => (
              <tr key={t.id} className={`row row-${t.status}`}>
                <td className="col-id">{t.id}</td>
                <td className="title">{t.title}</td>
                <td className="desc">{t.description}</td>
                <td>
                  <select
                    className={`status status-${t.status}`}
                    aria-label={`Статус задачи ${t.title}`}
                    value={t.status}
                    onChange={(e) => changeStatus(t.id, e.target.value)}
                  >
                    {Object.entries(STATUS_LABELS).map(([v, l]) => (
                      <option key={v} value={v}>{l}</option>
                    ))}
                  </select>
                </td>
                <td className="date">{new Date(t.created_at).toLocaleString('ru-RU')}</td>
                <td className="col-act">
                  <button
                    className="btn-del"
                    aria-label={`Удалить задачу ${t.title}`}
                    onClick={() => removeTask(t.id)}
                  >
                    Удалить
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer className="statusbar">
        <span className="c-new">{count('new')} новых</span>
        <span className="c-progress">{count('in_progress')} в работе</span>
        <span className="c-done">{count('done')} выполнено</span>
        <span className="total">Всего: {tasks.length}</span>
      </footer>
    </div>
  );
}
