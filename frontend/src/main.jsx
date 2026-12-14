import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { ShieldCheck, LockKeyhole, UserPlus, LogIn, LogOut, LayoutDashboard, BookOpen, ClipboardCheck, History, Users, BarChart3, Settings, Search, AlertCircle, GraduationCap, ArrowLeft, ArrowRight, Eye, EyeOff, Mail, KeyRound, Sparkles, ShieldAlert } from 'lucide-react';
import './style.css';
import PageBackground from './components/PageBackground.jsx';
import AuthPages from './pages/AuthPages.jsx';
import Dashboard from './pages/Dashboard.jsx';
import PhishingScenarios from './pages/PhishingScenarios.jsx';
import AwarenessLessons from './pages/AwarenessLessons.jsx';
import KnowledgeQuiz from './pages/KnowledgeQuiz.jsx';
import TrainingRecords from './pages/TrainingRecords.jsx';
import ManageScenarios from './pages/ManageScenarios.jsx';
import ManageQuiz from './pages/ManageQuiz.jsx';
import Employees from './pages/Employees.jsx';
import Reports from './pages/Reports.jsx';
const API = '';
const PAGE_KEY = 'phishguard_active_page';
const ALLOWED_PAGES = ['dashboard', 'lessons', 'scenarios', 'quiz', 'records', 'manage', 'questions', 'users', 'reports'];
const ADMIN_PAGES = ['manage', 'questions', 'users', 'reports'];
// Restores an allowed page from the session.
function restoredPage(user) {

  const saved = sessionStorage.getItem(PAGE_KEY);
  return ALLOWED_PAGES.includes(saved) && (!ADMIN_PAGES.includes(saved) || user?.role === 'admin') ? saved : 'dashboard';
}
// Manages application state and navigation.
function App() {

  // Stores session, form and page state.
  const [token, setToken] = useState(sessionStorage.getItem('spatp_token') || '');
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ full_name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [page, setPage] = useState(() => {
    const saved = sessionStorage.getItem(PAGE_KEY);
    return ALLOWED_PAGES.includes(saved) ? saved : 'dashboard';
  });
  const [data, setData] = useState({});
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [search, setSearch] = useState('');
  const [scenarioForm, setScenarioForm] = useState({ title: '', sender: '', subject: '', body: '', category: '', lesson: '' });
  const [questionForm, setQuestionForm] = useState({ scenario_id: '', question: 'Is this message phishing or legitimate?', correct_answer: 'Phishing', explanation: '' });
  const [resetEmail, setResetEmail] = useState('');
  const [resetPassword, setResetPassword] = useState('');
  const [resetToken, setResetToken] = useState(new URLSearchParams(window.location.search).get('reset_token') || '');
  const [sectionPage, setSectionPage] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [learningTab, setLearningTab] = useState('lessons');
  const [managementTab, setManagementTab] = useState('scenarios');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [demoTicket, setDemoTicket] = useState('');
  // Sends API requests with the access token.
  async function call(path, options = {}) {
    let response = await fetch(API + path, { ...options, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) } });
    let body = await response.json().catch(() => ({}));
    if (!response.ok)
      throw new Error(body.error || body.msg || 'Request failed');
    return body;
  }
  // Clears the session and resets application state.
  function clear() {
    sessionStorage.removeItem(PAGE_KEY);
    sessionStorage.removeItem('spatp_token');
    setToken('');
    setUser(null);
    setData({});
    setAnswers({});
    setResult(null);
    setSectionPage(1);
    setSearch('');
    setMode('login');
    setPage('dashboard');
    setMessage('You have logged out.');
  }
  useEffect(() => {
    if (token)
      call('/api/auth/me').then(x => setUser(x.user)).catch(clear);
  }, [token]);
  // Loads data for the selected page.
  async function load(next) {
    setMessage('');
    if (next === 'learning') {

      next = learningTab === 'lessons' ? 'lessons' : 'scenarios';
    }
    if (next === 'training-management') {

      next = managementTab === 'scenarios' ? 'manage' : 'questions';
    }
    if (!ALLOWED_PAGES.includes(next) || (ADMIN_PAGES.includes(next) && user?.role !== 'admin'))
      next = 'dashboard';
    setPage(next);
    sessionStorage.setItem(PAGE_KEY, next);
    setSectionPage(1);
    setSearch('');
    if (next === 'quiz') {

      setAnswers({});

      setResult(null);
    }
    try {

      let paths = { dashboard: '/api/dashboard/summary', records: `/api/training-records/${user.id}`, scenarios: '/api/scenarios', lessons: '/api/lessons', quiz: '/api/quiz', users: '/api/admin/users', reports: '/api/admin/reports', manage: '/api/admin/scenarios', questions: '/api/admin/questions' };

      if (paths[next]) {

        let r = await call(paths[next]);

        setData(d => ({ ...d, [next]: r }));

      }

      if (next === 'questions' && !data.manage) {

        let r = await call('/api/admin/scenarios');

        setData(d => ({ ...d, manage: r }));

      }
    }
    catch (e) {

      setMessage(e.message);
    }
  }
  useEffect(() => {
    if (user)
      load(restoredPage(user));
  }, [user?.id]);
  // Handles registration and sign-in.
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    try {

      if (mode === 'register') {

        let x = await call('/api/auth/register', { method: 'POST', body: JSON.stringify(form) });

        setMessage(x.message + ' — please sign in.');

        setMode('login');

        setForm({ full_name: '', email: '', password: '' });

      }
      else {

        let x = await call('/api/auth/login', { method: 'POST', body: JSON.stringify({ email: form.email, password: form.password }) });

        sessionStorage.removeItem(PAGE_KEY);

        setPage('dashboard');

        sessionStorage.setItem('spatp_token', x.access_token);

        setToken(x.access_token);

        setUser(x.user);

        setAnswers({});

        setResult(null);

        setData({});

        setSectionPage(1);

        setForm({ full_name: '', email: '', password: '' });

        setMessage('');

      }
    }
    catch (e) {

      setMessage(e.message);
    }
    finally {

      setBusy(false);
    }
  }
  // Sends an update and refreshes page data.
  async function action(path, method, body, next) {
    try {

      let x = await call(path, { method, body: body === undefined ? undefined : JSON.stringify(body) });

      setMessage(x.message || 'Saved successfully');

      if (next)
        await load(next);

      return x;
    }
    catch (e) {

      setMessage(e.message);

      return null;
    }
  }
  // Submits quiz answers and displays results.
  async function submitQuiz() {
    let x = await action('/api/quiz/submit', 'POST', { answers }, null);
    if (x) {

      setResult(x);

      setSectionPage(1);
    }
  }
  // Requests a local demo password reset ticket.
  async function checkEmail(e) {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    try {

      const x = await call('/api/auth/password/demo/check', { method: 'POST', body: JSON.stringify({ email: resetEmail }) });

      setDemoTicket(x.demo_ticket);

      setMode('reset');

      setResetPassword('');

      setConfirmPassword('');
    }
    catch (e) {

      setMessage(e.message);
    }
    finally {

      setBusy(false);
    }
  }
  // Confirms the new password and resets the account.
  async function confirmReset(e) {
    e.preventDefault();
    if (resetPassword !== confirmPassword) {

      setMessage('Passwords do not match');

      return;
    }
    setBusy(true);
    setMessage('');
    try {

      const x = await call('/api/auth/password/demo/confirm', { method: 'POST', body: JSON.stringify({ demo_ticket: demoTicket, new_password: resetPassword, confirm_password: confirmPassword }) });

      setDemoTicket('');

      setResetPassword('');

      setConfirmPassword('');

      setResetEmail('');

      setMode('login');

      setMessage(x.message);
    }
    catch (e) {

      setMessage(e.message);
    }
    finally {

      setBusy(false);
    }
  }
  // Returns to the sign-in form.
  function toLogin() {
    setMode('login');
    setMessage('');
    setDemoTicket('');
    setResetPassword('');
    setConfirmPassword('');
  }
  // Returns four items for the current page.
  function pageSlice(items) {
    return (items || []).slice((sectionPage - 1) * 4, sectionPage * 4);
  }
  // Displays previous and next page controls.
  function Pagination({ count }) {
    let total = Math.ceil(count / 4);
    return total > 1 ? <div className="pagination">
      <button disabled={sectionPage <= 1} onClick={() => {
        setSectionPage(n => n - 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}>
        <ArrowLeft size={16} /> Previous</button>
      <span>Page
        {sectionPage} of
        {total}
      </span>
      <button disabled={sectionPage >= total} onClick={() => {
        setSectionPage(n => n + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}>Next
        <ArrowRight size={16} />
      </button>
    </div> : null;
  }
  // Filters records by search text.
  function filtered(items, keys) {
    return (items || []).filter(x => keys.some(k => String(x[k] ?? '').toLowerCase().includes(search.toLowerCase())));
  }
  const viewProps = { data, load, pageSlice, filtered, Pagination, search, setSearch, sectionPage, setSectionPage, answers, setAnswers, result, setResult, submitQuiz, scenarioForm, setScenarioForm, questionForm, setQuestionForm, action, user, call };
  // Builds navigation according to the user role.
  const nav = [['dashboard', 'Dashboard', LayoutDashboard], ['learning', 'Learning Centre', BookOpen], ['quiz', 'Knowledge quiz', ClipboardCheck], ['records', 'My training records', History], ...(user?.role === 'admin' ? [['training-management', 'Training Management', ClipboardCheck], ['users', 'Employees', Users], ['reports', 'Performance reports', BarChart3]] : []),];
  return !user ? <AuthPages mode={mode} form={form} setForm={setForm} submit={submit} busy={busy} message={message} showPassword={showPassword} setShowPassword={setShowPassword} resetEmail={resetEmail} setResetEmail={setResetEmail} resetPassword={resetPassword} setResetPassword={setResetPassword} confirmPassword={confirmPassword} setConfirmPassword={setConfirmPassword} checkEmail={checkEmail} confirmReset={confirmReset} onLogin={toLogin} onForgot={() => {
    setMode('forgot');
    setMessage('');
  }} onRegister={() => {
    setMode('register');
    setMessage('');
  }} /> : <div className="shell">
    <PageBackground scene={page} />
    <aside className="side">
      <div className="brand">
        <ShieldCheck size={30} />
        <span>PHISH
          <span className="brandAccent">GUARD</span>
          <small>Awareness & Training</small>
        </span>
      </div>
      <div className="sideText">WORKSPACE</div>
      <div className="navGroup">
        {nav.map(([id, label, Icon]) => <button key={id} className={(page === id || (id === 'learning' && ['lessons', 'scenarios'].includes(page)) || (id === 'training-management' && ['manage', 'questions'].includes(page))) ? 'navActive' : 'navLink'} onClick={() => load(id)}>
          <Icon size={18} />
          {label}
        </button>)}
      </div>
      <div className="sideBottom">
        <div>
          {user.full_name}
        </div>
        <button onClick={async () => {
          try {

            await call('/api/auth/logout', { method: 'POST' });
          }
          catch (e) { }
          clear();
        }}>
          <LogOut size={16} /> Log out</button>
      </div>
    </aside>
    <main className={'page-' + page}>
      <section className="content">
        <div className="eyebrow">PHISHGUARD LEARNING PLATFORM</div>
        <h1>
          {page === 'dashboard' ? `Welcome, ${user.full_name.split(' ')[0]}` : (['lessons', 'scenarios'].includes(page) ? 'Learning Centre' : ['manage', 'questions'].includes(page) ? 'Training Management' : nav.find(n => n[0] === page)?.[1])}
        </h1>
        {message && <div className="notice">
          <AlertCircle size={17} />
          {message}
        </div>}
        <div className="dashboard">
          {page === 'dashboard' && <Dashboard {...viewProps} />}
          {['lessons', 'scenarios'].includes(page) && <div className="tabBar">
            <button className={page === 'lessons' ? 'selected' : ''} onClick={() => {
              setLearningTab('lessons');
              load('lessons');
            }}>Awareness Lessons</button>
            <button className={page === 'scenarios' ? 'selected' : ''} onClick={() => {
              setLearningTab('scenarios');
              load('scenarios');
            }}>Phishing Scenarios</button>
          </div>}
          {['manage', 'questions'].includes(page) && <div className="tabBar">
            <button className={page === 'manage' ? 'selected' : ''} onClick={() => {
              setManagementTab('scenarios');
              load('manage');
            }}>Manage Scenarios</button>
            <button className={page === 'questions' ? 'selected' : ''} onClick={() => {
              setManagementTab('questions');
              load('questions');
            }}>Manage Quiz</button>
          </div>}
          {page === 'scenarios' && <PhishingScenarios {...viewProps} />}
          {page === 'lessons' && <AwarenessLessons {...viewProps} />}
          {page === 'quiz' && <KnowledgeQuiz {...viewProps} />}
          {page === 'records' && <TrainingRecords {...viewProps} />}

          {page === 'manage' && <ManageScenarios {...viewProps} />}
          {page === 'questions' && <ManageQuiz {...viewProps} />}
          {page === 'users' && <Employees {...viewProps} />}
          {page === 'reports' && <Reports {...viewProps} />}

        </div>
        <div className="footerNote">
          <ShieldCheck size={16} /> Fictional scenarios only. No real phishing emails are sent or credentials collected in training.</div>
      </section>
    </main>
  </div>;
}
createRoot(document.getElementById('root')).render(<App />);

