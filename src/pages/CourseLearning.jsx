
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Play,
  CheckCircle2
} from "lucide-react";

function CourseLearning() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="course-learning-page">

      <button
        className="back-btn"
        onClick={() => navigate(`/courses/${id}`)}
      >
        <ArrowLeft size={18} />
        Back to Course
      </button>

      <div className="learning-header">
        <span>COURSE LEARNING</span>
        <h1>Start Learning</h1>
        <p>Continue your learning journey, one lesson at a time.</p>
      </div>

      <div className="learning-layout">

        <div className="learning-video-section">
          <div className="learning-video-placeholder">
            <Play size={55} />
            <p>Video Lesson</p>
          </div>

          <h2>Introduction to the Course</h2>
          <p>
            Welcome to your course. Start with the introduction
            and explore the learning materials.
          </p>
        </div>

        <aside className="learning-sidebar">
          <h2>
            <BookOpen size={20} />
            Course Lessons
          </h2>

          <div className="learning-lesson active">
            <Play size={16} />
            <span>01. Introduction</span>
          </div>

          <div className="learning-lesson">
            <BookOpen size={16} />
            <span>02. Getting Started</span>
          </div>

          <div className="learning-lesson">
            <BookOpen size={16} />
            <span>03. Core Concepts</span>
          </div>

          <div className="learning-lesson">
            <BookOpen size={16} />
            <span>04. Practical Examples</span>
          </div>

          <div className="learning-lesson">
            <BookOpen size={16} />
            <span>05. Course Summary</span>
          </div>
        </aside>

      </div>

    </div>
  );
}

export default CourseLearning;
