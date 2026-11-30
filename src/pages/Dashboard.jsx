import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  Clock3,
  Trophy,
  Target,
  ArrowRight,
  Play,
  CalendarDays,
  Users,
  Star
} from "lucide-react";

const courses = [
  {
    title: "Full Stack Web Development",
    instructor: "John Smith",
    category: "DEVELOPMENT",
    progress: 65,
    lessons: "13 of 20 lessons",
    color: "course-purple",
    icon: "code"
  },
  {
    title: "Java Programming",
    instructor: "Sarah Johnson",
    category: "PROGRAMMING",
    progress: 40,
    lessons: "8 of 20 lessons",
    color: "course-peach",
    icon: "java"
  },
  {
    title: "Database Management",
    instructor: "David Wilson",
    category: "DATABASE",
    progress: 85,
    lessons: "17 of 20 lessons",
    color: "course-mint",
    icon: "database"
  }
];
function Dashboard() {
    const navigate = useNavigate();
  return (
    <div className="dashboard-page">

      {/* Welcome Section */}
      <section className="welcome-banner">
        <div className="welcome-content">
          <span className="welcome-label">YOUR LEARNING SPACE</span>

          <h1>Welcome back, Student!</h1>

          <p>
            Every lesson brings you closer to your goals.
            Keep learning and make today count.
          </p>
          <button
            className="explore-btn"
            onClick={() => navigate("/courses")}
            >
            Explore courses <ArrowRight size={17} />
            </button>
        </div>

        <div className="welcome-art">
          <div className="art-circle">
            <BookOpen size={75} strokeWidth={1.3} />
          </div>
          <div className="art-star">✦</div>
          <div className="art-dot"></div>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-section">

        <div className="stat-card stat-lavender">
          <div className="stat-icon">
            <BookOpen size={23} />
          </div>
          <div>
            <h2>04</h2>
            <p>Enrolled Courses</p>
          </div>
        </div>

        <div className="stat-card stat-peach">
          <div className="stat-icon">
            <Trophy size={23} />
          </div>
          <div>
            <h2>12</h2>
            <p>Lessons Completed</p>
          </div>
        </div>

        <div className="stat-card stat-mint">
          <div className="stat-icon">
            <Target size={23} />
          </div>
          <div>
            <h2>86%</h2>
            <p>Average Score</p>
          </div>
        </div>

        <div className="stat-card stat-yellow">
          <div className="stat-icon">
            <Clock3 size={23} />
          </div>
          <div>
            <h2>18 hrs</h2>
            <p>Learning Time</p>
          </div>
        </div>

      </section>

      {/* Main Dashboard Grid */}
      <div className="dashboard-grid">

        {/* My Courses */}
        <section className="courses-section">

          <div className="section-heading">
            <div>
              <h2>Continue Learning</h2>
              <p>Pick up where you left off.</p>
            </div>

            <a href="/courses">View all <ArrowRight size={15}/></a>
          </div>

          <div className="course-list">

            {courses.map((course, index) => (
              <div className="learning-card" key={index}>

                <div className={`course-art ${course.color}`}>
                  <BookOpen size={43} strokeWidth={1.5} />
                  <span>{course.category}</span>
                </div>

                <div className="course-info">

                  <span className="course-category">
                    {course.category}
                  </span>

                  <h3>{course.title}</h3>

                  <p>By {course.instructor}</p>

                  <div className="course-progress">
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>

                    <span>{course.progress}%</span>
                  </div>

                  <div className="course-bottom">
                    <small>{course.lessons}</small>

                    <button className="resume-btn">
                      <Play size={13} fill="currentColor"/>
                      Resume
                    </button>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </section>

        {/* Right Column */}
        <aside className="dashboard-right">

          {/* Upcoming Assessment */}
          <section className="assessment-card">

            <div className="section-heading">
              <h2>Upcoming Test</h2>
              <CalendarDays size={20}/>
            </div>

            <span className="assessment-tag">NEXT ASSESSMENT</span>

            <h3>Java Programming</h3>

            <p>Unit 04 · Object Oriented Programming</p>

            <div className="assessment-details">
              <span><Clock3 size={15}/> 30 Minutes</span>
              <span><BookOpen size={15}/> 20 Questions</span>
            </div>

            <button className="assessment-btn">
              Start Assessment <ArrowRight size={16}/>
            </button>

          </section>

          {/* Community */}
          <section className="community-card">

            <div className="community-icon">
              <Users size={25}/>
            </div>

            <h3>Learn Together</h3>

            <p>
              Join study groups, meet learners and
              share knowledge with your community.
            </p>

            <button className="community-btn">
              Explore Community <ArrowRight size={15}/>
            </button>

          </section>

          {/* Weekly Goal */}
          <section className="goal-card">

            <div className="section-heading">
              <h3>Weekly Learning Goal</h3>
              <Star size={19}/>
            </div>

            <h2>6 / 10 hours</h2>

            <div className="goal-track">
              <div className="goal-fill"></div>
            </div>

            <p>You're making great progress this week!</p>

          </section>

        </aside>
      </div>

    </div>
  );
}

export default Dashboard;
