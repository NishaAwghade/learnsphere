
import {
  Trophy,
  Target,
  ClipboardCheck,
  TrendingUp,
  CheckCircle2,
  XCircle,
  CalendarDays,
  Clock3,
  Eye
} from "lucide-react";

const results = [
  {
    subject: "Java Programming",
    topic: "Object Oriented Programming",
    date: "Nov 25, 2026",
    score: 86,
    total: 100,
    grade: "A",
    status: "Passed",
    duration: "24 min"
  },
  {
    subject: "Database Management",
    topic: "SQL Fundamentals",
    date: "Nov 20, 2026",
    score: 92,
    total: 100,
    grade: "A+",
    status: "Passed",
    duration: "35 min"
  },
  {
    subject: "Python Programming",
    topic: "Python Basics",
    date: "Nov 15, 2026",
    score: 72,
    total: 100,
    grade: "B",
    status: "Passed",
    duration: "18 min"
  },
  {
    subject: "Web Development",
    topic: "HTML & CSS",
    date: "Nov 10, 2026",
    score: 45,
    total: 100,
    grade: "F",
    status: "Failed",
    duration: "28 min"
  }
];

function Results() {
  const average = Math.round(
    results.reduce((sum, item) => sum + item.score, 0) / results.length
  );

  const passed = results.filter(
    (item) => item.status === "Passed"
  ).length;

  return (
    <div className="results-page">

      {/* Page Header */}
      <div className="results-header">
        <div>
          <span className="page-eyebrow">PERFORMANCE OVERVIEW</span>
          <h1>My Results</h1>
          <p>Track your scores and understand your learning progress.</p>
        </div>

        <div className="results-header-icon">
          <Trophy size={30} />
        </div>
      </div>

      {/* Summary Cards */}
      <section className="results-summary">

        <div className="result-stat-card">
          <div className="result-stat-icon result-blue">
            <Target size={22} />
          </div>
          <div>
            <h2>{average}%</h2>
            <p>Average Score</p>
          </div>
        </div>

        <div className="result-stat-card">
          <div className="result-stat-icon result-green">
            <ClipboardCheck size={22} />
          </div>
          <div>
            <h2>{results.length}</h2>
            <p>Tests Attempted</p>
          </div>
        </div>

        <div className="result-stat-card">
          <div className="result-stat-icon result-purple">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <h2>{passed}</h2>
            <p>Tests Passed</p>
          </div>
        </div>

        <div className="result-stat-card">
          <div className="result-stat-icon result-orange">
            <TrendingUp size={22} />
          </div>
          <div>
            <h2>{Math.round((passed / results.length) * 100)}%</h2>
            <p>Pass Rate</p>
          </div>
        </div>

      </section>

      {/* Performance Overview */}
      <section className="performance-card">

        <div className="results-section-heading">
          <div>
            <h2>Performance Overview</h2>
            <p>Your recent assessment scores.</p>
          </div>
        </div>

        <div className="performance-content">

          <div className="performance-score">
            <span>Overall Average</span>
            <h2>{average}%</h2>
            <p>Across all attempted assessments</p>
          </div>

          <div className="performance-progress">
            <div className="performance-progress-heading">
              <span>Average Performance</span>
              <strong>{average}%</strong>
            </div>

            <div className="performance-track">
              <div
                className="performance-fill"
                style={{ width: `${average}%` }}
              ></div>
            </div>

            <div className="performance-note">
              <CheckCircle2 size={16} />
              <span>You are performing well. Keep it up!</span>
            </div>
          </div>

        </div>

      </section>

      {/* Assessment History */}
      <section className="results-history">

        <div className="results-section-heading">
          <div>
            <h2>Assessment History</h2>
            <p>Review your previous assessment results.</p>
          </div>

          <span>{results.length} Records</span>
        </div>

        <div className="results-table-wrapper">

          <table className="results-table">

            <thead>
              <tr>
                <th>ASSESSMENT</th>
                <th>DATE</th>
                <th>SCORE</th>
                <th>GRADE</th>
                <th>STATUS</th>
                <th>DURATION</th>
              </tr>
            </thead>

            <tbody>
              {results.map((item, index) => (
                <tr key={index}>

                  <td>
                    <div className="result-subject">
                      <strong>{item.subject}</strong>
                      <small>{item.topic}</small>
                    </div>
                  </td>

                  <td>
                    <span className="result-date">
                      <CalendarDays size={14} />
                      {item.date}
                    </span>
                  </td>

                  <td>
                    <strong className="result-score">
                      {item.score}/{item.total}
                    </strong>
                  </td>

                  <td>
                    <span className="result-grade">{item.grade}</span>
                  </td>

                  <td>
                    <span className={`result-status ${
                      item.status === "Passed"
                        ? "result-passed"
                        : "result-failed"
                    }`}>
                      {item.status === "Passed"
                        ? <CheckCircle2 size={14} />
                        : <XCircle size={14} />
                      }
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <span className="result-duration">
                      <Clock3 size={14} />
                      {item.duration}
                    </span>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}

export default Results;
