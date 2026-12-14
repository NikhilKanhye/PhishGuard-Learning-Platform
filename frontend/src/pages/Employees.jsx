import React from 'react';
import { ShieldCheck, Search, ArrowLeft, ArrowRight, ClipboardCheck, History, Users, BarChart3, BookOpen, AlertCircle } from 'lucide-react';
// Displays employee accounts and role controls.
export default function Employees(p) {
  const { data,
    load,
    pageSlice,
    filtered,
    Pagination,
    search,
    setSearch,
    sectionPage,
    setSectionPage,
    answers,
    setAnswers,
    result,
    setResult,
    submitQuiz,
    scenarioForm,
    setScenarioForm,
    questionForm,
    setQuestionForm,
    action,
    user,
    call
  } = p;
  return (<div className="panel">
    <h2>Employee management</h2>
    <div className="filter">
      <Search size={18} />
      <input placeholder="Find employee" value={search} onChange={e => setSearch(e.target.value)} />
    </div>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Change role</th>
        </tr>
      </thead>
      <tbody>
        {filtered(data.users?.users, ['full_name', 'email']).map(u => <tr key={u.id}>
          <td>
            {u.full_name}
          </td>
          <td>
            {u.email}
          </td>
          <td>
            {u.role}
          </td>
          <td>
            <select value={u.role} disabled={u.id === user.id} onChange={e => action(`/api/admin/users/${u.id}`, 'PATCH', { role: e.target.value }, 'users')}>
              <option value="employee">Employee</option>
              <option value="admin">Admin</option>
            </select>
          </td>
        </tr>)}
      </tbody>
    </table>
  </div>);
}

