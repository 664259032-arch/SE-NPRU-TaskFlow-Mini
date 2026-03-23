import useAuthStore from '../store/useAuthStore';

const RightPanel = () => {
  const { user } = useAuthStore();
  
  return (
    <div className="right-panel">
      <div className="rp-user">
        <div className="rp-user-avatar">
          <div style={{background: 'white', width: '20px', height: '20px', borderRadius: '50%'}}></div>
        </div>
        <div className="rp-user-name">{user?.name || 'Name Surname'}</div>
        <div className="rp-user-role">{user?.email || 'Adipisicing elit'}</div>
      </div>

      <div>
        <div className="rp-section-title">Plan</div>
        <div className="rp-plan-item">
          <div className="rp-plan-icon" style={{background: 'linear-gradient(to right, #4d7cff, #ff50a6)'}}>ABC</div>
          12:00 - 13:00
        </div>
        <div className="rp-plan-item">
          <div className="rp-plan-icon" style={{background: 'linear-gradient(to right, #ffb536, #ff50a6)'}}>DEF</div>
          13:00 - 14:00
        </div>
      </div>

      <div>
        <div className="rp-section-title">Efficiency</div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '1rem'}}>
          {/* Mock circular progress */}
          <div style={{width: '40px', height: '40px', borderRadius: '50%', border: '4px solid #4d7cff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold'}}>75</div>
          <div style={{width: '40px', height: '40px', borderRadius: '50%', border: '4px solid #9d50ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold'}}>44</div>
          <div style={{width: '40px', height: '40px', borderRadius: '50%', border: '4px solid #ff50a6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold'}}>68</div>
          <div style={{width: '40px', height: '40px', borderRadius: '50%', border: '4px solid #ffb536', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold'}}>55</div>
        </div>
      </div>
      
      <div>
        <div className="rp-section-title">Completed tasks</div>
        <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '100px', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem'}}>
          <div style={{width: '20px', background: '#4d7cff', height: '80%', borderRadius: '4px'}}></div>
          <div style={{width: '20px', background: '#9d50ff', height: '40%', borderRadius: '4px'}}></div>
          <div style={{width: '20px', background: '#ff50a6', height: '60%', borderRadius: '4px'}}></div>
          <div style={{width: '20px', background: '#ffb536', height: '50%', borderRadius: '4px'}}></div>
          <div style={{width: '20px', background: '#f0f1f4', height: '30%', borderRadius: '4px'}}></div>
        </div>
      </div>
    </div>
  );
};

export default RightPanel;
