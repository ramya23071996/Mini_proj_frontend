import React, { useEffect, useState } from 'react';
import axiosInstance from './axios';

function MiniProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosInstance.get('mini-projects/')
      .then(response => {
        setProjects(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Failed to load projects:', error);
        setLoading(false);
        alert('Failed to load projects');
      });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {projects.length === 0 ? (
        <p>No mini projects found.</p>
      ) : (
        projects.map(project => (
          <div key={project.id}>{project.name}</div>
        ))
      )}
    </div>
  );
}

export default MiniProjects;
