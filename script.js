/* ============================================================
   DATA
   ============================================================ */

const STAGES = [
  { id:'inquiry',     name:'New Inquiry',   color:'#8A94A0' },
  { id:'qualified',   name:'Qualified',     color:'#2B6CB0' },
  { id:'proposal',    name:'Proposal Sent', color:'#6C5CB0' },
  { id:'negotiation', name:'Negotiation',   color:'#8E4A62' },
  { id:'won',         name:'Won',           color:'#1F8A5F' },
];

const OWNERS = {
  JR: { name:'Jo Renner', color:'#2B6CB0' },
  MT: { name:'Marcus Teo', color:'#6C5CB0' },
  SP: { name:'Sana Patel', color:'#1F8A5F' },
};

const LEADS = [
  { id:1, company:'Northwind Logistics', contact:'Dana Cole', stage:'inquiry', value:8400, owner:'MT', days:2, pulse:['cold',null,null,null,'fresh'] },
  { id:2, company:'Fernbank Dental Group', contact:'R. Osei', stage:'inquiry', value:5200, owner:'SP', days:6, pulse:[null,null,null,null,'warm'] },
  { id:3, company:'Coastal Realty Partners', contact:'Liv Marsh', stage:'qualified', value:14800, owner:'JR', days:4, pulse:['warm','fresh','fresh',null,'fresh'] },
  { id:4, company:'BrightPath Nonprofit', contact:'T. Adeyemi', stage:'qualified', value:6100, owner:'MT', days:11, pulse:['cold','cold','warm',null,'warm'], flag:'Slow to respond' },
  { id:5, company:'Halden & Voss Law', contact:'C. Halden', stage:'proposal', value:22500, owner:'JR', days:3, pulse:['fresh','fresh','warm','fresh','fresh'] },
  { id:6, company:'Ridgeline Outfitters', contact:'Bex Farrow', stage:'proposal', value:9800, owner:'SP', days:9, pulse:['warm','warm',null,'warm','warm'] },
  { id:7, company:'Union Square Dental', contact:'P. Nakamura', stage:'negotiation', value:31000, owner:'JR', days:5, pulse:['fresh','fresh','fresh','warm','fresh'] },
  { id:8, company:'Alder & Finch Consulting', contact:'G. Okafor', stage:'negotiation', value:18700, owner:'MT', days:14, pulse:['cold','cold',null,'cold','warm'], flag:'Stalled 2 weeks' },
  { id:9, company:'Marlow Property Group', contact:'S. Marlow', stage:'won', value:26400, owner:'SP', days:1, pulse:['fresh','fresh','fresh','fresh','fresh'] },
];

const CLIENTS = [
  { name:'Union Square Dental', contact:'P. Nakamura', status:'active', owner:'JR', last:'Today', value:31000, pulse:['fresh','fresh','fresh','warm','fresh'] },
  { name:'Marlow Property Group', contact:'S. Marlow', status:'active', owner:'SP', last:'Yesterday', value:26400, pulse:['fresh','fresh','fresh','fresh','fresh'] },
  { name:'Alder & Finch Consulting', contact:'G. Okafor', status:'risk', owner:'MT', last:'14 days ago', value:18700, pulse:['cold','cold',null,'cold','warm'] },
  { name:'Coastal Realty Partners', contact:'Liv Marsh', status:'active', owner:'JR', last:'2 days ago', value:14800, pulse:['warm','fresh','fresh',null,'fresh'] },
  { name:'Halden & Voss Law', contact:'C. Halden', status:'active', owner:'JR', last:'3 days ago', value:22500, pulse:['fresh','fresh','warm','fresh','fresh'] },
  { name:'Fernbank Dental Group', contact:'R. Osei', status:'dormant', owner:'SP', last:'41 days ago', value:5200, pulse:[null,null,null,null,'cold'] },
  { name:'Ridgeline Outfitters', contact:'Bex Farrow', status:'risk', owner:'SP', last:'9 days ago', value:9800, pulse:['warm','warm',null,'warm','warm'] },
  { name:'BrightPath Nonprofit', contact:'T. Adeyemi', status:'risk', owner:'MT', last:'11 days ago', value:6100, pulse:['cold','cold','warm',null,'warm'] },
];

const TASKS = {
  overdue: [
    { title:'Send revised proposal to Alder & Finch', client:'Alder & Finch', type:'proposal', time:'Was due Mon', done:false },
    { title:'Call G. Okafor — check on stalled decision', client:'Alder & Finch', type:'call', time:'Was due Tue', done:false },
  ],
  today: [
    { title:'Confirm contract terms with P. Nakamura', client:'Union Square Dental', type:'email', time:'2:00 PM', done:false },
    { title:'Kickoff call — Marlow Property Group', client:'Marlow Property Group', type:'call', time:'4:30 PM', done:false },
  ],
  week: [
    { title:'Follow up on Fernbank re-engagement email', client:'Fernbank Dental Group', type:'email', time:'Thu', done:false },
    { title:'Prepare Q3 renewal deck', client:'Halden & Voss Law', type:'proposal', time:'Fri', done:false },
    { title:'Check in — Ridgeline Outfitters', client:'Ridgeline Outfitters', type:'call', time:'Fri', done:true },
  ],
};

const ICONS = {
  call:  '<svg class="task-icon" viewBox="0 0 20 20" fill="none"><path d="M4 3.5c0-.5.4-.9.9-.9h2.2c.4 0 .8.3.9.7l.7 2.5c.1.4 0 .8-.3 1l-1.2 1c1 2 2.6 3.6 4.6 4.6l1-1.2c.3-.3.7-.4 1-.3l2.5.7c.4.1.7.5.7.9v2.2c0 .5-.4.9-.9.9C9.9 16.6 3.4 10.1 4 3.5z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  email: '<svg class="task-icon" viewBox="0 0 20 20" fill="none"><rect x="2.5" y="4.5" width="15" height="11" rx="1.6" stroke="currentColor" stroke-width="1.4"/><path d="M3 5.5l7 5.5 7-5.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  proposal: '<svg class="task-icon" viewBox="0 0 20 20" fill="none"><rect x="4" y="2.5" width="12" height="15" rx="1.4" stroke="currentColor" stroke-width="1.4"/><path d="M7 7h6M7 10h6M7 13h3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
};

let collapsedStages = new Set();

function pulseHTML(pulse){
  return `<div class="pulse">${pulse.map(p => `<div class="pulse-tick ${p ? 't-'+p : ''}"></div>`).join('')}</div>`;
}

/* ============================================================
   PIPELINE — stage meter + vertical accordion stages
   ============================================================ */
function renderMeter(){
  const totalAll = LEADS.reduce((s,l)=>s+l.value,0);
  const bar = document.getElementById('meter-bar');
  const legend = document.getElementById('meter-legend');

  bar.innerHTML = STAGES.map(stage => {
    const total = LEADS.filter(l=>l.stage===stage.id).reduce((s,l)=>s+l.value,0);
    const pct = totalAll ? (total/totalAll*100) : 0;
    return `<div class="meter-seg" style="width:${pct}%; background:${stage.color}"></div>`;
  }).join('');

  legend.innerHTML = STAGES.map(stage => {
    const leads = LEADS.filter(l=>l.stage===stage.id);
    const total = leads.reduce((s,l)=>s+l.value,0);
    return `<div class="meter-legend-item">
      <span class="meter-legend-dot" style="background:${stage.color}"></span>
      ${stage.name} <span class="meter-legend-val">£${(total/1000).toFixed(1)}k</span>
    </div>`;
  }).join('');
}

function renderStats(){
  const totalValue = LEADS.reduce((s,l)=>s+l.value,0);
  const stalled = LEADS.filter(l=>l.flag).length;
  const avgDays = Math.round(LEADS.reduce((s,l)=>s+l.days,0)/LEADS.length);

  document.getElementById('stat-strip').innerHTML = `
    <div class="stat-card"><span class="stat-num">£${(totalValue/1000).toFixed(1)}k</span><span class="stat-label">Total pipeline value</span></div>
    <div class="stat-card"><span class="stat-num">${LEADS.length}</span><span class="stat-label">Active leads</span></div>
    <div class="stat-card"><span class="stat-num">${avgDays}d</span><span class="stat-label">Avg. time in stage</span></div>
    <div class="stat-card"><span class="stat-num" style="color:${stalled ? 'var(--rust)' : 'var(--ink)'}">${stalled}</span><span class="stat-label">Flagged / stalled</span></div>
  `;
}

function renderStageList(){
  const list = document.getElementById('stage-list');
  list.innerHTML = STAGES.map(stage => {
    const leads = LEADS.filter(l => l.stage === stage.id);
    const total = leads.reduce((s,l)=>s+l.value,0);
    const isCollapsed = collapsedStages.has(stage.id);
    return `
      <div class="stage-block ${isCollapsed ? 'is-collapsed':''}" data-stage="${stage.id}">
        <div class="stage-block-header" data-toggle="${stage.id}">
          <div class="stage-block-left">
            <span class="stage-dot" style="background:${stage.color}"></span>
            <span class="stage-block-name">${stage.name}</span>
            <span class="stage-block-count">${leads.length} lead${leads.length===1?'':'s'}</span>
          </div>
          <div class="stage-block-right">
            <span class="stage-block-total">£${total.toLocaleString()}</span>
            <svg class="stage-chevron" width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M5 8l5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
        </div>
        <div class="stage-rows">
          ${leads.map(l => `
            <div class="lead-row" data-lead="${l.id}">
              <div>
                <div class="lead-company">${l.company}</div>
                <div class="lead-contact">${l.contact}</div>
              </div>
              ${pulseHTML(l.pulse)}
              <div class="lead-value">£${(l.value/1000).toFixed(1)}k</div>
              <div class="lead-days">${l.days}d</div>
              <div>${l.flag ? `<span class="lead-flag">⚠ Flag</span>` : `<div class="avatar avatar-sm" style="background:${OWNERS[l.owner].color}">${l.owner}</div>`}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  list.querySelectorAll('[data-toggle]').forEach(header => {
    header.addEventListener('click', () => {
      const id = header.dataset.toggle;
      if (collapsedStages.has(id)) collapsedStages.delete(id); else collapsedStages.add(id);
      renderStageList();
    });
  });

  list.querySelectorAll('.lead-row').forEach(row => {
    row.addEventListener('click', (e) => {
      e.stopPropagation();
      const lead = LEADS.find(l => l.id === Number(row.dataset.lead));
      openLeadDrawer(lead);
    });
  });
}

/* ============================================================
   CLIENTS
   ============================================================ */
const STATUS_LABEL = { active:'Active', risk:'At risk', dormant:'Dormant' };
const STATUS_CLASS = { active:'pill-active', risk:'pill-risk', dormant:'pill-dormant' };

function renderClients(){
  const wrap = document.getElementById('client-list');
  wrap.innerHTML = CLIENTS.map((c,i) => `
    <div class="client-row" data-client="${i}">
      <div class="client-id-cell">
        <div class="avatar avatar-sm" style="background:${OWNERS[c.owner].color}">${c.owner}</div>
        <div>
          <div class="client-name">${c.name}</div>
          <div class="client-sub">${c.contact}</div>
        </div>
      </div>
      <span class="pill ${STATUS_CLASS[c.status]}">${STATUS_LABEL[c.status]}</span>
      ${pulseHTML(c.pulse)}
      <span class="last-contact">${c.last}</span>
      <span class="value-mono">£${c.value.toLocaleString()}</span>
      <span class="row-arrow">&rsaquo;</span>
    </div>
  `).join('');

  wrap.querySelectorAll('.client-row').forEach(row => {
    row.addEventListener('click', () => openClientDrawer(CLIENTS[Number(row.dataset.client)]));
  });
}

/* ============================================================
   TASKS — full-width vertical groups
   ============================================================ */
function renderTasks(){
  const groups = [
    { key:'overdue', title:'Overdue', color:'var(--rust)' },
    { key:'today',   title:'Today',   color:'var(--blue)' },
    { key:'week',    title:'This week', color:'var(--muted)' },
  ];
  document.getElementById('task-list').innerHTML = groups.map(g => `
    <div>
      <div class="task-group-header">
        <span class="task-group-bar" style="background:${g.color}"></span>
        <span class="task-group-title">${g.title}</span>
        <span class="task-group-count">${TASKS[g.key].filter(t=>!t.done).length} open</span>
      </div>
      <div class="task-card">
        ${TASKS[g.key].map((t, idx) => `
          <div class="task-row">
            <button class="task-check" data-group="${g.key}" data-idx="${idx}" style="${t.done ? 'background:var(--green); border-color:var(--green)' : ''}"></button>
            <div>
              <div class="task-title" style="${t.done ? 'text-decoration:line-through;color:var(--muted)' : ''}">${t.title}</div>
              <div class="task-meta">
                ${ICONS[t.type]}
                <span class="task-chip">${t.client}</span>
                <span class="task-time ${g.key==='overdue' ? 'is-overdue':''}">${t.time}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.task-check').forEach(btn => {
    btn.addEventListener('click', () => {
      TASKS[btn.dataset.group][Number(btn.dataset.idx)].done ^= true;
      TASKS[btn.dataset.group][Number(btn.dataset.idx)].done = !!TASKS[btn.dataset.group][Number(btn.dataset.idx)].done;
      renderTasks();
      updateTaskBadge();
    });
  });
}

function updateTaskBadge(){
  const open = Object.values(TASKS).flat().filter(t=>!t.done).length;
  document.getElementById('task-badge').textContent = open;
}

/* ============================================================
   DRAWER
   ============================================================ */
const backdrop = document.getElementById('drawer-backdrop');
const drawerContent = document.getElementById('drawer-content');

function openLeadDrawer(l){
  drawerContent.innerHTML = `
    <div class="avatar avatar-md" style="background:${OWNERS[l.owner].color}">${l.owner}</div>
    <h2 class="drawer-title">${l.company}</h2>
    <p class="drawer-sub">${l.contact} · Owned by ${OWNERS[l.owner].name}</p>
    <div class="drawer-section">
      <p class="drawer-label">Engagement, last 5 touchpoints</p>
      ${pulseHTML(l.pulse)}
    </div>
    <div class="drawer-section">
      <p class="drawer-label">Deal</p>
      <div class="drawer-row"><span>Stage</span><span>${STAGES.find(s=>s.id===l.stage).name}</span></div>
      <div class="drawer-row"><span>Value</span><span>£${l.value.toLocaleString()}</span></div>
      <div class="drawer-row"><span>Time in stage</span><span>${l.days} days</span></div>
    </div>
    ${l.flag ? `<div class="drawer-section"><p class="drawer-label">Flag</p><div class="drawer-note" style="color:var(--rust); border-color:var(--rust-dim); background:var(--rust-dim)">⚠ ${l.flag} — consider a personal call before the next scheduled email.</div></div>` : ''}
    <div class="drawer-section">
      <p class="drawer-label">Next step</p>
      <div class="drawer-note">Suggested: log a call within 48 hours to keep the engagement pulse fresh.</div>
    </div>
  `;
  backdrop.classList.add('is-open');
}

function openClientDrawer(c){
  drawerContent.innerHTML = `
    <div class="avatar avatar-md" style="background:${OWNERS[c.owner].color}">${c.owner}</div>
    <h2 class="drawer-title">${c.name}</h2>
    <p class="drawer-sub">${c.contact} · ${STATUS_LABEL[c.status]}</p>
    <div class="drawer-section">
      <p class="drawer-label">Engagement, last 5 touchpoints</p>
      ${pulseHTML(c.pulse)}
    </div>
    <div class="drawer-section">
      <p class="drawer-label">Account</p>
      <div class="drawer-row"><span>Annual value</span><span>£${c.value.toLocaleString()}</span></div>
      <div class="drawer-row"><span>Owner</span><span>${OWNERS[c.owner].name}</span></div>
      <div class="drawer-row"><span>Last contact</span><span>${c.last}</span></div>
    </div>
    <div class="drawer-section">
      <p class="drawer-label">Note</p>
      <div class="drawer-note">${c.status === 'risk' ? 'Engagement has cooled — schedule a check-in call this week.' : c.status === 'dormant' ? 'No contact in over a month. A re-engagement email is queued.' : 'Relationship is healthy. Keep the current cadence.'}</div>
    </div>
  `;
  backdrop.classList.add('is-open');
}

document.getElementById('drawer-close').addEventListener('click', () => backdrop.classList.remove('is-open'));
backdrop.addEventListener('click', (e) => { if (e.target === backdrop) backdrop.classList.remove('is-open'); });

/* ============================================================
   TAB SWITCHING
   ============================================================ */
document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    document.querySelectorAll('.view').forEach(v => v.classList.add('is-hidden'));
    document.getElementById('view-' + btn.dataset.view).classList.remove('is-hidden');
    window.scrollTo({ top:0, behavior:'smooth' });
  });
});

document.getElementById('new-lead-btn').addEventListener('click', () => {
  alert('In the full product this opens a "New lead" form — kept out of this prototype to focus on the three core workflow screens.');
});

/* ============================================================
   INIT
   ============================================================ */
renderMeter();
renderStats();
renderStageList();
renderClients();
renderTasks();
updateTaskBadge();