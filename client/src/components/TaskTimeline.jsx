import { MoreVertical } from 'lucide-react';

const TaskTimeline = () => {
  return (
    <div className="timeline-card">
      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '2rem'}}>
        <div style={{display: 'flex', gap: '3rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600}}>
          <span>28</span><span>29</span><span>30</span><span>31</span><span>01</span><span>02</span><span>03</span><span>04</span><span>05</span><span>06</span>
        </div>
      </div>

      <div className="timeline-grid">
        {/* Task A */}
        <div className="timeline-bar-wrapper">
          <div className="timeline-label">
            <div className="timeline-avatar" style={{background: 'var(--accent-blue)'}}>A</div>
            <span>Incididunt ut labore et...</span>
            <MoreVertical size={16} style={{marginLeft: 'auto', color: 'var(--text-secondary)'}} />
          </div>
          <div className="timeline-track">
            <div className="timeline-progress" style={{background: 'var(--accent-blue)', width: '60%', left: '0'}}>
              <div style={{width: '20px', height: '20px', background: 'white', borderRadius: '50%', marginRight: '10px'}}></div>
              55%
            </div>
          </div>
        </div>

        {/* Task B */}
        <div className="timeline-bar-wrapper">
          <div className="timeline-label">
            <div className="timeline-avatar" style={{background: 'var(--accent-purple)'}}>B</div>
            <span>Enim ad minim veniam</span>
            <MoreVertical size={16} style={{marginLeft: 'auto', color: 'var(--text-secondary)'}} />
          </div>
          <div className="timeline-track">
            <div className="timeline-progress" style={{background: 'var(--accent-purple)', width: '70%', left: '15%'}}>
              <div style={{width: '20px', height: '20px', background: 'white', borderRadius: '50%', marginRight: '10px'}}></div>
              80%
            </div>
          </div>
        </div>

        {/* Task C */}
        <div className="timeline-bar-wrapper">
          <div className="timeline-label">
            <div className="timeline-avatar" style={{background: 'var(--accent-pink)'}}>C</div>
            <span>Adipiscing elit sed</span>
            <MoreVertical size={16} style={{marginLeft: 'auto', color: 'var(--text-secondary)'}} />
          </div>
          <div className="timeline-track">
            <div className="timeline-progress" style={{background: 'var(--accent-pink)', width: '45%', left: '15%'}}>
              <div style={{width: '20px', height: '20px', background: 'white', borderRadius: '50%', marginRight: '10px'}}></div>
              65%
            </div>
          </div>
        </div>

        {/* Task D */}
        <div className="timeline-bar-wrapper">
          <div className="timeline-label">
            <div className="timeline-avatar" style={{background: 'var(--accent-orange)'}}>D</div>
            <span>Excepteur sint occaecat</span>
            <MoreVertical size={16} style={{marginLeft: 'auto', color: 'var(--text-secondary)'}} />
          </div>
          <div className="timeline-track">
            <div className="timeline-progress" style={{background: 'var(--accent-orange)', width: '55%', left: '40%'}}>
              <div style={{width: '20px', height: '20px', background: '#333', borderRadius: '50%', marginRight: '10px'}}></div>
              75%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskTimeline;
