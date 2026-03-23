import { useNavigate } from 'react-router-dom';
import { MessageSquare, MoreVertical, Edit2, Trash2 } from 'lucide-react';

const TaskCard = ({ task, onDelete, themeColor }) => {
  const navigate = useNavigate();
  const firstLetter = task.title.charAt(0).toUpperCase();

  return (
    <div className="kanban-card">
      <div className="kb-card-header">
        <div className="kb-icon" style={{background: themeColor}}>{firstLetter}</div>
        <div style={{flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
          {task.title}
        </div>
        <div style={{display: 'flex', gap: '4px'}}>
            <MoreVertical size={16} style={{color: 'var(--text-secondary)', cursor: 'pointer'}} onClick={() => navigate(`/tasks/${task._id}`)} />
            <Trash2 size={16} style={{color: 'var(--text-secondary)', cursor: 'pointer'}} onClick={() => onDelete(task._id)} />
        </div>
      </div>
      <div className="kb-card-body">
        {task.description || 'No description added...'}
      </div>
      <div className="kb-card-footer">
        <div style={{display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-secondary)', fontSize: '0.75rem'}}>
          <MessageSquare size={14} /> 3
          <span style={{marginLeft: '8px', background: 'var(--border-color)', padding: '2px 6px', borderRadius: '4px'}}>
            {task.priority || 'medium'}
          </span>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
           <div className="kb-progress-bar" style={{width: '60px', margin: 0}}>
             <div className="kb-progress-fill" style={{background: themeColor, width: '75%'}}></div>
           </div>
           <span style={{fontSize: '0.75rem', fontWeight: 600}}>75%</span>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
