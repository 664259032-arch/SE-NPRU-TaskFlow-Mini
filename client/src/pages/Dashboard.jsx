import { useEffect } from 'react';
import useTaskStore from '../store/useTaskStore';
import { AlertCircle } from 'lucide-react';
import TaskTimeline from '../components/TaskTimeline';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';

const Dashboard = () => {
  const { tasks, isLoading, error, fetchTasks, createTask, deleteTask } = useTaskStore();

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreateTask = async (formData) => {
    await createTask(formData);
  };

  const draftTasks = tasks.filter(t => t.status === 'todo');
  const inProgressTasks = tasks.filter(t => t.status === 'in_progress');
  // For visual matching, split 'done' and 'editing' if needed, or just map them
  const editingTasks = tasks.filter(t => t.status === 'editing' || (t.status === 'in_progress' && t.priority === 'high'));
  const doneTasks = tasks.filter(t => t.status === 'done');

  return (
    <div className="dashboard-content">
      <div className="dash-header">
        <h1>Task Management</h1>
        <p>01 Division / 01 Department / A Team</p>
      </div>

      <TaskTimeline />

      <TaskForm onSubmit={handleCreateTask} isLoading={isLoading} />

      {error && (
        <div className="error-message">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {isLoading && tasks.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>Loading tasks...</div>
      ) : (
        <div className="kanban-board">
          {/* Column 1: DRAFT */}
          <div className="kanban-column">
            <div className="kanban-header">DRAFT</div>
            {draftTasks.map((task) => (
              <TaskCard key={task._id} task={task} onDelete={deleteTask} themeColor="var(--accent-blue)" />
            ))}
          </div>

          {/* Column 2: IN PROGRESS */}
          <div className="kanban-column">
            <div className="kanban-header">IN PROGRESS</div>
            {inProgressTasks.map((task) => (
              <TaskCard key={task._id} task={task} onDelete={deleteTask} themeColor="var(--accent-purple)" />
            ))}
          </div>

          {/* Column 3: EDITING */}
          <div className="kanban-column">
            <div className="kanban-header">EDITING</div>
            {editingTasks.map((task) => (
              <TaskCard key={task._id} task={task} onDelete={deleteTask} themeColor="var(--accent-pink)" />
            ))}
          </div>

          {/* Column 4: DONE */}
          <div className="kanban-column">
            <div className="kanban-header">DONE</div>
            {doneTasks.map((task) => (
              <TaskCard key={task._id} task={task} onDelete={deleteTask} themeColor="var(--accent-orange)" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
