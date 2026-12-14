import React, { useEffect, useMemo, useState } from 'react';
import { Search, BarChart3, Users, ClipboardCheck, TrendingUp, AlertCircle, X } from 'lucide-react';
const NEEDS_IMPROVEMENT_BELOW = 70;
const numeric = value => Number(value) || 0;
// Displays employee performance reports and filters.
export default function Reports({ data,
  filtered,
  search,
  setSearch,
  call
}) {

  const reports = data.reports?.reports || [];
  const [selectedId, setSelectedId] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailError, setDetailError] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const summary = useMemo(() => {

    const trained = reports.filter(r => numeric(r.completed) > 0);

    const attempts = reports.reduce((sum, r) => sum + numeric(r.completed), 0);
    // Calculates the attempt-weighted average.
     const weightedAverage = attempts ? reports.reduce((sum, r) => sum + numeric(r.average_score) * numeric(r.completed), 0) / attempts : 0;

    return { employees: reports.length, attempts, average: weightedAverage, needingHelp: trained.filter(r => numeric(r.average_score) < NEEDS_IMPROVEMENT_BELOW).length };
  }, [reports]);
  // Filters reports by search and training status.
  const visible = filtered(reports, ['full_name', 'email']).filter(r => {

    if (statusFilter === 'all')
      return true;

    if (statusFilter === 'not-started')
      return numeric(r.completed) === 0;

    if (statusFilter === 'needs-improvement')
      return numeric(r.completed) > 0 && numeric(r.average_score) < NEEDS_IMPROVEMENT_BELOW;

    return numeric(r.completed) > 0 && numeric(r.average_score) >= NEEDS_IMPROVEMENT_BELOW;
  });
  useEffect(() => {
    setSelectedId(null);
    setDetail(null);
    setDetailError('');
  }, [data.reports]);
  // Loads an employee’s detailed report.
  async function viewDetails(employee) {

    setSelectedId(employee.id);

    setDetail(null);

    setDetailError('');

    setLoading(true);

    try {

      const response = await call(`/api/admin/reports/${employee.id}`);

      setDetail(response);

    }
    catch (err) {

      setDetailError(err.message || 'Unable to load employee training details.');

    }
    finally {

      setLoading(false);

    }
  }
  // Downloads the filtered reports as CSV.
  function exportCsv() {

    const rows = visible;

    const csv = ['Name,Email,Completed,Average score', ...rows.map(r => [r.full_name, r.email, r.completed, r.average_score].map(v => '"' + String(v ?? '').replaceAll('"', '""') + '"').join(','))].join('\r\n');

    const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));

    const anchor = document.createElement('a');

    anchor.href = url;

    anchor.download = 'phishguard_training_report.csv';

    anchor.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <div className="panel performancePanel">
    <h2>Training performance</h2>
    <p className="performanceIntro">Review employee quiz participation, average scores and individual training attempts.</p>
    <div className="performanceStats">
      <div className="performanceStat">
        <Users size={19} />
        <span>Total employees</span>
        <strong>
          {summary.employees}
        </strong>
      </div>
      <div className="performanceStat">
        <ClipboardCheck size={19} />
        <span>Completed quizzes</span>
        <strong>
          {summary.attempts}
        </strong>
      </div>
      <div className="performanceStat">
        <TrendingUp size={19} />
        <span>Overall average score</span>
        <strong>
          {summary.attempts ? `${summary.average.toFixed(1)}%` : '—'}
        </strong>
      </div>
      <div className="performanceStat">
        <AlertCircle size={19} />
        <span>Need improvement</span>
        <strong>
          {summary.needingHelp}
        </strong>
      </div>
    </div>
    <p className="performanceFootnote">Needs improvement: employees with at least one quiz and an average below
      {NEEDS_IMPROVEMENT_BELOW}%. Overall average is weighted by completed quizzes.</p>

    <div className="performanceChart">
      <div className="performanceSectionTitle">
        <BarChart3 size={19} />
        <h3>Employee average scores</h3>
      </div>
      {reports.filter(r => numeric(r.completed) > 0).length ? reports.filter(r => numeric(r.completed) > 0).map(r => <div className="performanceBarRow" key={r.id}>

        <div className="performanceBarLabel">
          <span>
            {r.full_name}
          </span>
          <strong>
            {numeric(r.average_score).toFixed(1)}%</strong>
        </div>

        <div className="performanceBarTrack">
          <div className={`performanceBarFill ${numeric(r.average_score) < NEEDS_IMPROVEMENT_BELOW ? 'performanceBarLow' : ''}`} style={{ width: `${Math.max(0, Math.min(100, numeric(r.average_score)))}%` }} />
        </div>
      </div>) : <p className="muted">No completed quizzes to chart yet.</p>}
    </div>

    <div className="performanceToolbar">
      <div className="filter">
        <Search size={18} />
        <input aria-label="Find employee" placeholder="Find employee" value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <select aria-label="Filter by performance" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>

        <option value="all">All employees</option>
        <option value="on-track">On track</option>
        <option value="needs-improvement">Needs improvement</option>
        <option value="not-started">Not started</option>
      </select>
      <button onClick={exportCsv}>Export CSV</button>
    </div>
    <div className="performanceTableScroll">
      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Completed</th>
            <th>Average score</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {visible.map(r => <tr key={r.id}>
            <td>
              {r.full_name}
            </td>
            <td>
              {r.completed}
            </td>
            <td>
              {numeric(r.average_score).toFixed(1)}%</td>
            <td>
              <button onClick={() => viewDetails(r)}>View details</button>
            </td>
          </tr>)}
          {!visible.length && <tr>
            <td colSpan={4}>No employees match your search or filter.</td>
          </tr>}
        </tbody>
      </table>
    </div>

    {selectedId !== null && <div className="performanceDetails" role="region" aria-label="Employee performance details">
      <div className="performanceDetailsHead">
        <h3>Employee performance details</h3>
        <button aria-label="Close details" onClick={() => {
          setSelectedId(null);
          setDetail(null);
          setDetailError('');
        }}>
          <X size={17} />
        </button>
      </div>
      {loading && <p>Loading training history…</p>}
      {detailError && <p role="alert">
        {detailError}
      </p>}
      {detail && <>

        <h4>
          {detail.employee.full_name}
        </h4>
        <p className="muted">
          {detail.employee.email}
        </p>

        <p>
          <strong>
            {detail.employee.completed}
          </strong> completed quiz attempt(s) ·
          <strong>
            {numeric(detail.employee.average_score).toFixed(1)}%</strong> average score</p>

        <div className="performanceTableScroll">
          <table>
            <thead>
              <tr>
                <th>Quiz</th>
                <th>Score</th>
                <th>Completed on</th>
              </tr>
            </thead>
            <tbody>

              {detail.attempts.map(attempt => <tr key={attempt.id}>
                <td>
                  {attempt.title}
                </td>
                <td>
                  {attempt.score}%</td>
                <td>
                  {attempt.created_at ? new Date(attempt.created_at).toLocaleString() : '—'}
                </td>
              </tr>)}

              {!detail.attempts.length && <tr>
                <td colSpan={3}>This employee has not completed a quiz yet.</td>
              </tr>}
            </tbody>
          </table>
        </div>
      </>}
    </div>}
  </div>;
}

