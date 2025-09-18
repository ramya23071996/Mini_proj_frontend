import { useState, useEffect } from 'react';
import axios from '../api/axios';
import MiniProjectList from '../components/MiniProjectList';
import MiniProjectForm from '../components/MiniProjectForm';
import { useAuth } from '../context/AuthContext';

export default function TraineeDashboard() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [showForm, setShowForm] = useState(false);

  async function fetchProjects() {
    setLoading(true);
    try {
      const res = await axios.get('/mini-projects', {
        params: { assigned_trainee: user.id },
      });
      setProjects(res.data);
    } catch (err) {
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
        alert('Invalid project');
        return;
      }
      setShowForm(false);
      setEditingProject(null);
      fetchProjects();
    } catch {
      alert('Failed to update project');
    }
  }

  return (
    <div>
      <h2>Trainee Dashboard</h2>
      {loading ? (
        'Loading...'
      ) : (
        <>
          <MiniProjectList projects={projects} canEdit={true} onEdit={(proj) => { setEditingProject(proj); setShowForm(true); }} />
          {showForm && (
            <MiniProjectForm project={editingProject} onSave={handleSave} onCancel={() => { setShowForm(false); setEditingProject(null); }} />
          )}
        </>
      )}
    </div>
  );
}
