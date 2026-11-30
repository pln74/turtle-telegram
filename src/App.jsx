import { useState } from 'react';

const tasks = [
  { title: 'Daily check-in', detail: 'Open TURTLE today', reward: '+100', done: false },
  { title: 'Explore the missions', detail: 'Discover available activities', reward: '+250', done: false },
  { title: 'Invite a friend', detail: 'Grow the TURTLE community', reward: '+500', done: false },
];

export default function App() {
  const [points, setPoints] = useState(0);
  const [energy, setEnergy] = useState(500);
  const [tab, setTab] = useState('game');
  const [completed, setCompleted] = useState([]);

  function tap() {
    if (energy <= 0) return;
    setPoints(value => value + 1);
    setEnergy(value => value - 1);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand"><span className="brand-mark">T</span><span>TURTLE</span></div>
        <div className="profile">PLAYER</div>
      </header>

      <section className="hero">
        <p className="eyebrow">TURTLE COMMUNITY</p>
        <h1>Your journey<br/><span>starts here.</span></h1>
        <p className="subheading">Collect points, complete missions and climb the leaderboard.</p>
      </section>

      <section className="balance-card">
        <p className="muted-label">YOUR POINTS</p>
        <div className="balance">{points.toLocaleString('en-US')} <span>PTS</span></div>
        <div className="balance-line"><span>ENERGY</span><strong>{energy} / 500</strong></div>
        <div className="energy-track"><span style={{width:`${energy / 5}%`}} /></div>
        <button className="turtle-button" onClick={tap} aria-label="Collect one point">
          <span className="turtle-symbol">T</span>
          <span className="tap-label">TAP TO COLLECT</span>
        </button>
        <p className="hint">Prototype mode · points are currently local test data</p>
      </section>

      <nav className="tabs" aria-label="Main navigation">
        {[['game','Game'],['missions','Missions'],['friends','Friends'],['ranking','Ranking']].map(([id,label]) =>
          <button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)}>{label}</button>
        )}
      </nav>

      <section className="content-panel">
        {tab === 'game' && <><div className="section-heading"><div><p className="eyebrow">OVERVIEW</p><h2>Welcome back.</h2></div><span className="status-dot">● ONLINE</span></div><p className="body-copy">Your TURTLE space is ready. Collect points and check back for new activities.</p></>}
        {tab === 'missions' && <><div className="section-heading"><div><p className="eyebrow">EARN POINTS</p><h2>Missions</h2></div></div><div className="mission-list">{tasks.map((task,index)=><article className="mission" key={task.title}><div><strong>{task.title}</strong><p>{task.detail}</p></div><button disabled={completed.includes(index)} onClick={()=>setCompleted(items=>[...items,index])}>{completed.includes(index)?'Done':task.reward}</button></article>)}</div><p className="hint">Mission rewards are visual placeholders until the server is connected.</p></>}
        {tab === 'friends' && <><div className="section-heading"><div><p className="eyebrow">COMMUNITY</p><h2>Invite friends</h2></div></div><p className="body-copy">Bring your friends into TURTLE. Your personal referral link will appear here once Telegram identity and the backend are connected.</p><div className="placeholder">REFERRAL LINK<br/><span>Coming soon</span></div></>}
        {tab === 'ranking' && <><div className="section-heading"><div><p className="eyebrow">COMMUNITY</p><h2>Leaderboard</h2></div></div><div className="placeholder">THE TURTLE LEADERBOARD<br/><span>Will appear here after database integration</span></div></>}
      </section>
      <footer> T U R T L E <span>·</span> EARLY ACCESS</footer>
    </main>
  );
}
