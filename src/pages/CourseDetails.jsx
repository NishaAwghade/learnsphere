
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Clock3,
  UserRound,
  Play,
  CheckCircle2
} from "lucide-react";

const courseData = [
  {
    id: 1,
    title: "Full Stack Web Development",
    instructor: "John Smith",
    category: "Development",
    progress: 65,
    lessons: "13 of 20 lessons",
    duration: "12 weeks",
    description:
      "Learn frontend and backend development, build responsive websites and create full-stack applications using modern web technologies."
  },
  {
    id: 2,
    title: "Java Programming",
    instructor: "Sarah Johnson",
    category: "Programming",
    progress: 40,
    lessons: "8 of 20 lessons",
    duration: "10 weeks",
    description:
      "Learn Java programming fundamentals, object-oriented programming, exception handling and practical application development."
  },
  {
    id: 3,
    title: "Database Management",
    instructor: "David Wilson",
    category: "Database",
    progress: 85,
    lessons: "17 of 20 lessons",
    duration: "8 weeks",
    description:
      "Understand database concepts, SQL queries, relational database design and database management techniques."
  },
  {
    id: 4,
    title: "Python for Beginners",
    instructor: "Emily Brown",
    category: "Programming",
    progress: 25,
    lessons: "5 of 20 lessons",
    duration: "6 weeks",
    description:
      "Start learning Python with variables, loops, functions, data structures and beginner-friendly programming exercises."
  },
  {
    id: 5,
    title: "Frontend Development",
    instructor: "Michael Lee",
    category: "Development",
    progress: 55,
    lessons: "11 of 20 lessons",
    duration: "9 weeks",
    description:
      "Learn HTML, CSS, JavaScript and React to create attractive, responsive and interactive web applications."
  }
];

function CourseDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const course = courseData.find(
    (item) => item.id === Number(id)
  );

  if (!course) {
    return (
      <div className="course-details-page">
        <h2>Course Not Found</h2>
        <button onClick={() => navigate("/courses")}>
          Back to Courses
        </button>
      </div>
    );
  }

  return (
    <div className="course-details-page">

      <button
        className="back-btn"
        onClick={() => navigate("/courses")}
      >
        <ArrowLeft size={18} />
        Back to Courses
      </button>

      <div className="course-details-header">

        <span className="course-category">
          {course.category}
        </span>

        <h1>{course.title}</h1>

        <p>{course.description}</p>

        <div className="course-details-meta">
          <span>
            <BookOpen size={17} />
            {course.lessons}
          </span>

          <span>
            <Clock3 size={17} />
            {course.duration}
          </span>

          <span>
            <UserRound size={17} />
            {course.instructor}
          </span>
        </div>

      </div>

      <div className="course-overview">

        <h2>About This Course</h2>

        <p>{course.description}</p>

        <div className="details-progress">

          <div className="details-progress-heading">
            <span>Your Learning Progress</span>
            <strong>{course.progress}%</strong>
          </div>

          <div className="catalog-progress-track">
            <div
              className="catalog-progress-fill"
              style={{ width: `${course.progress}%` }}
            ></div>
          </div>

        </div>

        <div className="course-detail-info">
          <div>
            <UserRound size={20} />
            <span>Instructor</span>
            <strong>{course.instructor}</strong>
          </div>

          <div>
            <Clock3 size={20} />
            <span>Duration</span>
            <strong>{course.duration}</strong>
          </div>

          <div>
            <CheckCircle2 size={20} />
            <span>Completed Lessons</span>
            <strong>{course.lessons}</strong>
          </div>
        </div>

        <button
            className="start-learning-btn"
            onClick={() => navigate(`/courses/${id}/learn`)}
            >
            <Play size={17} fill="currentColor" />
            Start Learning
            </button>

      </div>

    </div>
  );
}

export default CourseDetails;
