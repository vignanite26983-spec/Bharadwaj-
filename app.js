// HostelHub shared data layer (localStorage prototype, no backend)
const KEY = 'hostelhub_v1', SESS = 'hostelhub_session';
const today = () => new Date().toISOString().slice(0, 10);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => '₹' + Number(n).toLocaleString('en-IN');

function seed() {
  const students = [
    ['Aarav Sharma','student1','CSE','101'], ['Priya Nair','priya','ECE','101'],
    ['Rohan Mehta','rohan','ME','102'], ['Sneha Rao','sneha','IT','103'],
    ['Karan Patel','karan','CSE','104'], ['Isha Verma','isha','EEE','104']
  ].map((s, i) => ({ id: i + 1, name: s[0], username: s[1], password: 'student123', course: s[2], room: s[3],
                     fee: { total: 60000, paid: i % 3 === 0 ? 60000 : 30000 } }));
  const rooms = ['101','102','103','104','105'].map(no => ({ no, capacity: 2 }));
  const attendance = {};
  for (let d = 1; d <= 10; d++) {
    const date = new Date(Date.now() - d * 864e5).toISOString().slice(0, 10);
    attendance[date] = {};
    students.forEach(s => attendance[date][s.id] = (s.id * d) % 7 === 0 ? 'A' : 'P');
  }
  const complaints = [{ id: 1, studentId: 3, title: 'Fan not working', detail: 'Ceiling fan in room 102 is stuck.', status: 'Pending', date: today() }];
  return { students, rooms, attendance, complaints, wardenPass: 'warden123' };
}
function load() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d) return d; } catch (e) {}
  const d = seed(); save(d); return d;
}
function save(d) { localStorage.setItem(KEY, JSON.stringify(d)); }
function resetData() { localStorage.removeItem(KEY); }

function session() { try { return JSON.parse(sessionStorage.getItem(SESS)); } catch (e) { return null; } }
function login(role, user, pass) {
  const d = load();
  if (role === 'Warden') {
    if (user === 'warden' && pass === d.wardenPass) return { role, name: 'Warden' };
    return null;
  }
  const s = d.students.find(x => x.username === user && x.password === pass);
  return s ? { role, id: s.id, name: s.name } : null;
}
function requireRole(role) {
  const s = session();
  if (!s || s.role !== role) { location.href = 'index.html'; return null; }
  return s;
}
function logout() { sessionStorage.removeItem(SESS); location.href = 'index.html'; }
function attendancePct(d, id) {
  const days = Object.values(d.attendance).filter(day => id in day);
  return days.length ? Math.round(days.filter(day => day[id] === 'P').length / days.length * 100) : 0;
}
// tab switching helper for dashboards
function initTabs() {
  const btns = document.querySelectorAll('.nav button');
  const show = id => {
    document.querySelectorAll('[data-section]').forEach(s => s.classList.toggle('hidden', s.dataset.section !== id));
    btns.forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === id)));
  };
  btns.forEach(b => b.addEventListener('click', () => show(b.dataset.tab)));
  show(btns[0].dataset.tab);
}
