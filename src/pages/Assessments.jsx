
import {
  ClipboardCheck,
  Clock3,
  BookOpen,
  CalendarDays,
  ArrowRight,
  CheckCircle2,
  Code2,
  Database,
  Brain
} from "lucide-react";

const assessments = [
  {
    title: "Java Programming",
    subject: "Object Oriented Programming",
    type: "Technical Quiz",
    duration: "30 Minutes",
    questions: "20 Questions",
    difficulty: "Intermediate",
    status: "Upcoming",
    date: "Dec 05, 2026",
    icon: Code2,
    color: "assessment-blue"
  },
  {
    title: "Database Management",
    subject: "SQL & Database Concepts",
    type: "Subject Test",
    duration: "45 Minutes",
    questions: "25 Questions",
    difficulty: "Intermediate",
    status: "Upcoming",
    date: "Dec 08, 2026",
    icon: Database,
    color: "assessment-green"
  },
  {
    title: "Python Programming",
    subject: "Python Fundamentals",
    type: "Practice Quiz",
    duration: "20 Minutes",
    questions: "15 Questions",
    difficulty: "Beginner",
    status: "Completed",
    date: "Nov 25, 2026",
    icon: Brain,
    color: "assessment-purple"
  }
];

function Assessments() {
  const upcoming = assessments.filter(
    (item) => item.status === "Upcoming"
  );

  const completed = assessments.filter(
    (item) => item.status === "Completed"
  );

  return (
    <div className="assessments-page">

      <div className="assessments-header">
        <div>
          <span className="page-eyebrow">TEST YOUR KNOWLEDGE</span>
          <h1>Assessments</h1>
          <p>Practice, evaluate your skills and track your progress.</p>
        </div>

        <div className="assessment-header-icon">
          <ClipboardCheck size={30} />
        </div>
      </div>

      <section className="assessment-summary">

        <div className="assessment-summary-card">
          <div className="summary-icon summary-blue">
            <ClipboardCheck size={22} />
          </div>
          <div>
            <h2>{assessments.length.toString().padStart(2, "0")}</h2>
            <p>Total Assessments</p>
          </div>
        </div>

        <div className="assessment-summary-card">
          <div className="summary-icon summary-orange">
            <Clock3 size={22} />
          </div>
          <div>
            <h2>{upcoming.length.toString().padStart(2, "0")}</h2>
            <p>Upcoming</p>
          </div>
        </div>

        <div className="assessment-summary-card">
          <div className="summary-icon summary-green">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <h2>{completed.length.toString().padStart(2, "0")}</h2>
            <p>Completed</p>
          </div>
        </div>

      </section>

      <section className="assessment-list-section">

        <div className="assessment-list-heading">
          <div>
            <h2>Available Assessments</h2>
            <p>Choose an assessment to test your understanding.</p>
          </div>
          <span>{assessments.length} Assessments</span>
        </div>

        <div className="assessment-list">

          {assessments.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="assessment-item" key={index}>

                <div className={`assessment-item-icon ${item.color}`}>
                  <Icon size={25} />
                </div>

                <div className="assessment-item-content">

                  <div className="assessment-item-top">
                    <span className="assessment-type">{item.type}</span>

                    <span className={`assessment-status ${
                      item.status === "Upcoming"
                        ? "status-upcoming"
                        : "status-completed"
                    }`}>
                      {item.status}
                    </span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.subject}</p>

                  <div className="assessment-meta">
                    <span>
                      <Clock3 size={15} />
                      {item.duration}
                    </span>

                    <span>
                      <BookOpen size={15} />
                      {item.questions}
                    </span>

                    <span>
                      <CalendarDays size={15} />
                      {item.date}
                    </span>
                  </div>

                </div>

                <div className="assessment-item-action">

                  <span className="difficulty-label">
                    {item.difficulty}
                  </span>

                  <button
                    className="start-assessment-btn"
                    disabled={item.status === "Completed"}
                  >
                    {item.status === "Upcoming"
                      ? "Start Assessment"
                      : "Completed"}

                    {item.status === "Upcoming" && (
                      <ArrowRight size={16} />
                    )}
                  </button>

                </div>

              </div>
            );
          })}

        </div>

      </section>

    </div>
  );
}

export default Assessments;
