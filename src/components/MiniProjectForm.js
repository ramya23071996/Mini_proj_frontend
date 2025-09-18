import { useState, useEffect } from 'react';

export default function MiniProjectForm({ project, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    assigned_trainee: '',
    priority: 'medium',
    status: 'assigned',
    due_date: '',
  });

  useEffect(() => {
    if (project) setForm(project);
  }, [project]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Title</label>
        <input name="title" value={form.title} onChange={handleChange} required />
      </div>
      <div>
        <label>Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} />
      </div>
      <div>
        <label>Assign to Trainee</label>
        <input name="assigned_trainee" value={form.assigned_trainee} onChange={handleChange} required />
      </div>
      <div>
        <label>Priority</label>
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option>high</option>
          <option>medium</option>
          <option>low</option>
        </select>
      </div>
      <div>
        <label>Status</label>
        <select name="status" value={form.status} onChange={handleChange}>
          <option>assigned</option>
          <option>inprogress</option>
          <option>complete</option>
        </select>
      </div>
      <div>
        <label>Due Date</label>
        <input type="date" name="due_date" value={form.due_date} onChange={handleChange} required />
      </div>
      <button type="submit">Save</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}
