import React from 'react';
import { ShieldCheck, Search, ArrowLeft, ArrowRight, ClipboardCheck, History, Users, BarChart3, BookOpen, AlertCircle } from 'lucide-react';
// Displays the user dashboard and training summary.
export default function Dashboard(p) {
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
  return (<>
    <div className="welcome">
      <div className="iconBox">
        <ShieldCheck />
      </div>
      <div>
        <h2>Your learning hub</h2>
        <p>Welcome to PhishGuard. All phishing scenarios are fictional and safe.</p>
      </div>
    </div>
    <div className="tiles">
      <div>
        <span>COMPLETED QUIZZES</span>
        <strong>
          {data.dashboard?.completed ?? '—'}
        </strong>
        <small>Your saved training sessions</small>
      </div>
      <div>
        <span>AVERAGE SCORE</span>
        <strong>
          {data.dashboard?.average_score ?? 0}%</strong>
        <small>Across completed sessions</small>
      </div>
    </div>
    <div className="panel">
      <h2>Recommended next steps</h2>
      {(data.dashboard?.recommendations || []).map((r, i) => <p key={i}>
        {r}
      </p>)}
      <button className="primary" onClick={() => load('scenarios')}>Explore phishing scenarios</button>
    </div>
  </>);
}

