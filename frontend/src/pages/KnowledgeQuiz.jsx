import React from 'react';
import { ShieldCheck, Search, ArrowLeft, ArrowRight, ClipboardCheck, History, Users, BarChart3, BookOpen, AlertCircle } from 'lucide-react';
// Displays quiz questions, answers and results.
export default function KnowledgeQuiz(p) {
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
      <h2>Knowledge challenge</h2>
      <p>Read each fictional message carefully. Decide whether it is phishing or legitimate. Your answers are private to your account.</p>
      <div className="quizProgress">
        {Object.keys(answers).length} /
        {(data.quiz?.questions || []).length} answered</div>
    </div>
    {!result ? <>
      {pageSlice(data.quiz?.questions).map((q, i) => <div className="panel questionCard" key={q.id}>
        <span className="questionNumber">QUESTION
          {(sectionPage - 1) * 4 + i + 1}
        </span>
        <h3>
          {q.question}
        </h3>
        <div className="emailPreview">
          <p>
            <b>
              {q.scenario_title}
            </b>
          </p>
          <p>
            <b>From:</b>
            {q.sender}
          </p>
          <p>
            <b>Subject:</b>
            {q.subject}
          </p>
          <p>
            {q.body}
          </p>
        </div>
        <div className="choiceGrid">
          {q.choices.map(c => <label className={'choice ' + (answers[q.id] === c ? 'chosen' : '')} key={c}>
            <input type="radio" name={'q' + q.id} checked={answers[q.id] === c} onChange={() => setAnswers({ ...answers, [q.id]: c })} />
            {c}
          </label>)}
        </div>
      </div>)}
      <Pagination count={(data.quiz?.questions || []).length} />
      <button className="primary quizSubmit" disabled={!data.quiz?.questions?.length || Object.keys(answers).length !== data.quiz.questions.length} onClick={submitQuiz}>Submit quiz and save my score</button>
    </> : <div className="panel resultsPanel">
      <div className="scoreCircle">
        {result.score}%</div>
      <h2>Challenge complete!</h2>
      <p>Your result is saved to your personal training history.</p>
      {result.details.map(d => <p key={d.question_id}>
        <b>
          {d.title} —
          {d.correct ? 'Correct' : 'Incorrect'}.</b> Correct answer:
        {d.correct_answer}.
        {d.explanation}
      </p>)}
      <button className="primary" onClick={() => load('records')}>View my training records</button>
      <button className="secondaryButton" onClick={() => {
        setAnswers({});
        setResult(null);
        setSectionPage(1);
      }}>Try again</button>
    </div>}
  </>);
}

