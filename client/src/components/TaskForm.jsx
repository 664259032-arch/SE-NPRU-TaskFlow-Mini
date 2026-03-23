import { useState } from 'react';
import { Plus } from 'lucide-react';

const TaskForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'todo'
  });

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title) return;
    
    onSubmit(formData);
    setFormData({ title: '', description: '', priority: 'medium', status: 'todo' });
  };

  return (
    <div className="task-form-panel">
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div className="form-group" style={{ flex: '1', minWidth: '300px', marginBottom: '0' }}>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={onChange}
            placeholder="What needs to be done?"
            required
          />
        </div>
        <div className="form-group" style={{ width: '150px', marginBottom: '0' }}>
          <select name="priority" value={formData.priority} onChange={onChange}>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: 'auto' }} disabled={isLoading}>
          <Plus size={18} /> Add Task
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
