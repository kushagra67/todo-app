import React, { useState, useEffect } from 'react';

// Simple To-Do app (React + Tailwind-ready)
// Default export: <ToDoApp />

export default function ToDoApp() {
  const [taskText, setTaskText] = useState('');
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem('todo.tasks');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('todo.tasks', JSON.stringify(tasks));
  }, [tasks]);

  function addTask(e) {
    e?.preventDefault?.();
    const trimmed = taskText.trim();
    if (!trimmed) return;
    setTasks(prev => [
      ...prev,
      { id: Date.now().toString(), text: trimmed, done: false }
    ]);
    setTaskText('');
  }

  function toggleDone(id) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  function removeTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  function clearCompleted() {
    setTasks(prev => prev.filter(t => !t.done));
  }

  function editTask(id, newText) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, text: newText } : t));
  }

  const visible = tasks.filter(t => {
    if (filter === 'active') return !t.done;
    if (filter === 'completed') return t.done;
    return true;
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-4">✨ Smart To-Do</h1>

        <form onSubmit={addTask} className="flex gap-2">
          <input
            value={taskText}
            onChange={e => setTaskText(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700"
          >
            Add
          </button>
        </form>

        <div className="mt-4">
          <div className="flex gap-2 items-center justify-between">
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1 rounded ${filter === 'all' ? 'bg-indigo-100' : 'bg-gray-100'}`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('active')}
                className={`px-3 py-1 rounded ${filter === 'active' ? 'bg-indigo-100' : 'bg-gray-100'}`}
              >
                Active
              </button>
              <button
                onClick={() => setFilter('completed')}
                className={`px-3 py-1 rounded ${filter === 'completed' ? 'bg-indigo-100' : 'bg-gray-100'}`}
              >
                Completed
              </button>
            </div>
            <div className="text-sm text-gray-500">{tasks.length} tasks</div>
          </div>

          <ul className="mt-4 divide-y rounded-md border overflow-hidden">
            {visible.length === 0 && (
              <li className="p-4 text-center text-gray-400">
                No tasks here — add one above ✍️
              </li>
            )}

            {visible.map(task => (
              <li key={task.id} className="p-3 flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleDone(task.id)}
                  className="w-5 h-5"
                />

                <EditableText
                  text={task.text}
                  done={task.done}
                  onSave={newText => editTask(task.id, newText)}
                />

                <div className="ml-auto flex gap-2">
                  <button
                    onClick={() => removeTask(task.id)}
                    className="text-sm px-2 py-1 rounded bg-red-50 text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-3 flex items-center justify-between text-sm text-gray-600">
            <div>
              <button
                onClick={clearCompleted}
                className="px-3 py-1 rounded bg-gray-100"
              >
                Clear completed
              </button>
            </div>
            <div className="text-xs">Tip: tasks are saved in localStorage</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EditableText({ text, done, onSave }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(text);

  useEffect(() => setValue(text), [text]);

  function save() {
    const t = value.trim();
    if (!t) return;
    onSave(t);
    setEditing(false);
  }

  if (editing) {
    return (
      <div className="flex-1 flex items-center gap-2">
        <input
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && save()}
          className="flex-1 p-2 border rounded"
          autoFocus
        />
        <button
          onClick={save}
          className="px-2 py-1 rounded bg-green-50 text-green-600"
        >
          Save
        </button>
        <button
          onClick={() => {
            setEditing(false);
            setValue(text);
          }}
          className="px-2 py-1 rounded bg-gray-100"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex items-center gap-3">
      <span
        onDoubleClick={() => setEditing(true)}
        className={`break-words ${done ? 'line-through text-gray-400' : ''}`}
      >
        {text}
      </span>
      <button
        onClick={() => setEditing(true)}
        className="text-xs px-2 py-1 rounded bg-blue-50 text-blue-600"
      >
        Edit
      </button>
    </div>
  );
}
