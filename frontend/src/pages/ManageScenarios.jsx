import React from 'react';
import { ShieldCheck, Search, ArrowLeft, ArrowRight, ClipboardCheck, History, Users, BarChart3, BookOpen, AlertCircle } from 'lucide-react';
// Provides phishing scenario management controls.
export default function ManageScenarios(p) {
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
      <h2>
        {scenarioForm.id ? 'Edit scenario' : 'Create fictional scenario'}
      </h2>
      <form onSubmit={async (e) => {
        e.preventDefault();
        let id = scenarioForm.id;
        let payload = { ...scenarioForm };
        delete payload.id;
        let x = await action(id ? `/api/admin/scenarios/${id}` : '/api/admin/scenarios', id ? 'PUT' : 'POST', payload, 'manage');
        if (x)
          setScenarioForm({ title: '', sender: '', subject: '', body: '', category: '', lesson: '' });
      }}>
        {['title', 'sender', 'subject', 'category', 'body', 'lesson'].map(k => <label key={k}>
          {k}
          <input required maxLength="3000" value={scenarioForm[k]} onChange={e => setScenarioForm({ ...scenarioForm, [k]: e.target.value })} />
        </label>)}
        <button className="primary">
          {scenarioForm.id ? 'Save changes' : 'Create scenario'}
        </button>
      </form>
    </div>
    {(data.manage?.scenarios || []).map(s => <div className="panel" key={s.id}>
      <h3>
        {s.title}
      </h3>
      <p>
        {s.subject}
      </p>
      <button onClick={() => setScenarioForm(s)}>Edit</button>
      <button onClick={() => {
        if (confirm('Delete this scenario?'))
          action(`/api/admin/scenarios/${s.id}`, 'DELETE', undefined, 'manage');
      }}>Delete</button>
    </div>)}
  </>);
}

