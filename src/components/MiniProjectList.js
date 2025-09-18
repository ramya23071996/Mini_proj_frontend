export default function MiniProjectList({ projects, onEdit, onDelete, canEdit }) {
  if (!projects.length) return <p>No mini projects found.</p>;

  return (
    <ul>
      {projects.map((proj) => (
        <li key={proj.id} style={{ margin: '1rem 0' }}>
          <h3>{proj.title}</h3>
          <p>{proj.description}</p>
          <p>Status: {proj.status}</p>
          <p>Priority: {proj.priority}</p>
          <p>Due: {new Date(proj.due_date).toLocaleDateString()}</p>
          {canEdit && (
            <>
              <button onClick={() => onEdit(proj)}>Edit</button>
              <button onClick={() => onDelete(proj.id)}>Delete</button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
