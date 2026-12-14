import React from 'react';
import { ShieldCheck, Search, ArrowLeft, ArrowRight, ClipboardCheck, History, Users, BarChart3, BookOpen, AlertCircle } from 'lucide-react';
// Displays the user’s training history.
export default function TrainingRecords(p) {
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
    <h2>Training history</h2>
    {data.records?.records?.length ? <table>
      <thead>
        <tr>
          <th>Training</th>
          <th>Score</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {data.records.records.map(r => <tr key={r.id}>
          <td>
            {r.title}
          </td>
          <td>
            {r.score}%</td>
          <td>
            {r.created_at}
          </td>
        </tr>)}
      </tbody>
    </table> : <p>No training records yet. Complete a quiz to create your first record.</p>}
  </div>);
}

