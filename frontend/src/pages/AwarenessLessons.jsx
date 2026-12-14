import React from 'react';
import { ShieldCheck, Search, ArrowLeft, ArrowRight, ClipboardCheck, History, Users, BarChart3, BookOpen, AlertCircle } from 'lucide-react';
// Displays searchable awareness lessons.
export default function AwarenessLessons(p) {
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
    <div className="panel introPanel">
      <h2>Learn the habits that stop scams</h2>
      <p>Short practical lessons to help you spot warning signs before you click.</p>
    </div>
    {pageSlice(data.lessons?.lessons).map(l => <div className="panel" key={l.id}>
      <h2>
        {l.title}
      </h2>
      <p>
        {l.body}
      </p>
    </div>)}
    <Pagination count={(data.lessons?.lessons || []).length} />
  </>);
}

