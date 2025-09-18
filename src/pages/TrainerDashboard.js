import { useState, useEffect } from 'react';
import axios from '../api/axios';
import MiniProjectList from '../components/MiniProjectList';
import MiniProjectForm from '../components/MiniProjectForm';

export default function TrainerDashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [showForm, setShowForm] = useState(false);

  async function fetchProjects() {
    setLoading(true);
    try {
      const res = await axios.get('/mini-projects');
      setProjects(res.data);
    } catch {
      alert('Failed to load projects');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProjects();
  }, []);

  async function handleSave(project) {
    try {
      if (project.id) {
        await axios.put(`/mini-projects/${project.id}/`, project);
      } else {
        await axios.post('/mini-projects/', project);
      }
      setShowForm(false);
      setEditingProject(null);
      fetchProjects();
    } catch {
      alert('Failed to save project');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this mini project?')) return;
    try {
      await axios.delete(`/mini-projects/${id}/`);
      fetchProjects();
    } catch {
      alert('Failed to delete');
    }
  }

  return (
    <div>
      <h2>Trainer Dashboard</h2>
      <button onClick={() => setShowForm(true)}>Create Mini Project</button>
      {loading ? (
        'Loading...'
      ) : (
        <>
          <MiniProjectList projects={projects} canEdit={true} onEdit={(proj) => { setEditingProject(proj); setShowForm(true); }} onDelete={handleDelete} />
          {showForm && (
            <MiniProjectForm project={editingProject} onSave={handleSave} onCancel={() => { setShowForm(false); setEditingProject(null); }} />
          )}
        </>
      )}
    </div>
  );
}
