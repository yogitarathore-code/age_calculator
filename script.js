// Utility: Formatters
const fmt = new Intl.NumberFormat();
const fmtDate = (d) => new Intl.DateTimeFormat(undefined, { dateStyle: 'full', timeZone: "Asia/Kolkata" }).format(d);
const weekday = (d) => new Intl.DateTimeFormat(undefined, { weekday: 'long', timeZone: "Asia/Kolkata" }).format(d);

// Max date = today
const dobInput = document.getElementById('dob');
const todayLocal = new Date();
dobInput.max = new Date(todayLocal.getTime() - todayLocal.getTimezoneOffset()*60000).toISOString().split('T')[0];

function makeValidDate(year, month, day){
  const d = new Date(year, month, day);
  if (d.getMonth() !== month){
    return new Date(year, month + 1, 0);
  }
  return d;
}

function startOfDay(d){ const x = new Date(d); x.setHours(0,0,0,0); return x; }

function diffYMD(from, to){
  let y = to.getFullYear() - from.getFullYear();
  let m = to.getMonth() - from.getMonth();
  let d = to.getDate() - from.getDate();
  if (d < 0){
    m -= 1;
    const prevMonth = new Date(to.getFullYear(), to.getMonth(), 0);
    d += prevMonth.getDate();
  }
  if (m < 0){ y -= 1; m += 12; }
  return {y,m,d};
}

function calc(){
  const val = dobInput.value;
  const errEl = document.getElementById('error');
  errEl.hidden = true; errEl.textContent = '';

  if (!val){ errEl.textContent = 'Please select your date of birth.'; errEl.hidden = false; return; }
  const dob = new Date(val + 'T00:00:00');
  const now = new Date();
  const today = startOfDay(now);

  if (dob > today){ errEl.textContent = 'Date of birth cannot be in the future.'; errEl.hidden = false; return; }

  // Age exact Y-M-D
  const {y, m, d} = diffYMD(dob, today);
  document.getElementById('years').textContent = fmt.format(y);
  document.getElementById('months').textContent = fmt.format(m);
  document.getElementById('days').textContent = fmt.format(d);

  // Total days
  const totalMs = today - dob;
  const totalDays = Math.floor(totalMs / 86400000);
  document.getElementById('totalDays').textContent = fmt.format(totalDays);

  // Next birthday
  const thisYear = today.getFullYear();
  let nextBday = makeValidDate(thisYear, dob.getMonth(), dob.getDate());
  if (nextBday < today) nextBday = makeValidDate(thisYear + 1, dob.getMonth(), dob.getDate());
  const daysLeft = Math.ceil((startOfDay(nextBday) - today) / 86400000);

  document.getElementById('nextDate').textContent = fmtDate(nextBday);
  document.getElementById('weekday').textContent = weekday(nextBday);
  document.getElementById('daysLeft').textContent = fmt.format(daysLeft);
  document.getElementById('turns').textContent = fmt.format(y + 1);
}

document.getElementById('calc').addEventListener('click', calc);
document.getElementById('reset').addEventListener('click', ()=>{
  dobInput.value = '';
  ['years','months','days','totalDays','nextDate','weekday','daysLeft','turns'].forEach(id=>{
    document.getElementById(id).textContent = '—';
  });
  const errEl = document.getElementById('error'); errEl.hidden = true; errEl.textContent = '';
});
document.getElementById('copy').addEventListener('click', async ()=>{
  const txt = `Age: ${document.getElementById('years').textContent} years, ${document.getElementById('months').textContent} months, ${document.getElementById('days').textContent} days\nTotal days: ${document.getElementById('totalDays').textContent}\nNext birthday: ${document.getElementById('nextDate').textContent} (${document.getElementById('weekday').textContent}), in ${document.getElementById('daysLeft').textContent} days, turning ${document.getElementById('turns').textContent}`;
  try{ await navigator.clipboard.writeText(txt); alert('Copied to clipboard!'); }catch(e){ alert('Copy failed.'); }
});

// footer year
document.getElementById('yr').textContent = new Date().getFullYear();
