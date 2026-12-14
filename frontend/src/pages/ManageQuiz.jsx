import React from 'react';
import { ShieldCheck, Search, ArrowLeft, ArrowRight, ClipboardCheck, History, Users, BarChart3, BookOpen, AlertCircle } from 'lucide-react';
// Provides quiz question management controls.
export default function ManageQuiz(p) {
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
    <div className="panel">
      <h2>Create quiz question</h2>
      <form onSubmit={async (e) => {
        e.preventDefault();
        let x = await action('/api/admin/questions', 'POST', questionForm, 'questions');
        if (x)
          setQuestionForm({ scenario_id: '', question: 'Is this message phishing or legitimate?', correct_answer: 'Phishing', explanation: '' });
      }}>
        <label>Scenario
          <select required value={questionForm.scenario_id} onChange={e => setQuestionForm({ ...questionForm, scenario_id: e.target.value })}>
            <option value="">Select scenario</option>
            {(data.manage?.scenarios || []).map(s => <option key={s.id} value={s.id}>
              {s.title}
            </option>)}
          </select>
        </label>
        <label>Question
          <input required value={questionForm.question} onChange={e => setQuestionForm({ ...questionForm, question: e.target.value })} />
        </label>
        <label>Correct answer
          <select value={questionForm.correct_answer} onChange={e => setQuestionForm({ ...questionForm, correct_answer: e.target.value })}>
            <option>Phishing</option>
            <option>Legitimate</option>
          </select>
        </label>
        <label>Explanation
          <input required value={questionForm.explanation} onChange={e => setQuestionForm({ ...questionForm, explanation: e.target.value })} />
        </label>
        <button className="primary">Create question</button>
      </form>
    </div>
    {(data.questions?.questions || []).map(q => <div className="panel" key={q.id}>
      <h3>
        {q.scenario_title}
      </h3>
      <p>
        {q.question} —
        {q.correct_answer}
      </p>
      <button onClick={() => {
        if (confirm('Delete question?'))
          action(`/api/admin/questions/${q.id}`, 'DELETE', undefined, 'questions');
      }}>Delete</button>
    </div>)}
  </>);
}

