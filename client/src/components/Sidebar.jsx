import { LayoutDashboard, Mail, CheckSquare, Calendar, Globe, BarChart2, DollarSign } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <div style={{width: '24px', height: '24px', background: 'var(--accent-blue)', borderRadius: '6px'}} />
        TaskFlow
      </div>
      
      <div className="menu-label">Menu</div>
      <ul className="menu-list">
        <li className="menu-item active"><LayoutDashboard size={18} /> DASHBOARD</li>
        <li className="menu-item"><Mail size={18} /> MESSAGE</li>
        <li className="menu-item"><CheckSquare size={18} /> TASKS</li>
        <li className="menu-item"><Calendar size={18} /> PLANNING</li>
        <li className="menu-item"><Globe size={18} /> GLOBAL</li>
        <li className="menu-item"><BarChart2 size={18} /> ANALYTICS</li>
        <li className="menu-item"><DollarSign size={18} /> FINANCE</li>
      </ul>
    </div>
  );
};

export default Sidebar;
