import React from 'react';
import { ShieldCheck, Search, ArrowLeft, ArrowRight, ClipboardCheck, History, Users, BarChart3, BookOpen, AlertCircle } from 'lucide-react';
// Displays fictional phishing examples and guidance.
export default function PhishingScenarios(p) {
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
    <div className="filter">
      <Search size={18} />
      <input placeholder="Search scenarios" value={search} onChange={e => setSearch(e.target.value)} />
    </div>
    {pageSlice(filtered(data.scenarios?.scenarios, ['title', 'sender', 'subject', 'category'])).map(s => <div className="panel" key={s.id}>
      <span className="tag">
        {s.category}
      </span>
      <h2>
        {s.title}
      </h2>
      <p>
        <b>From:</b>
        {s.sender}
      </p>
      <p>
        <b>Subject:</b>
        {s.subject}
      </p>
      <p>
        {s.body}
      </p>
      <details>
        <summary>Learning tip</summary>
        <p>
          {s.lesson}
        </p>
      </details>
    </div>)}
    <Pagination count={filtered(data.scenarios?.scenarios, ['title', 'sender', 'subject', 'category']).length} />
  </>);
}

