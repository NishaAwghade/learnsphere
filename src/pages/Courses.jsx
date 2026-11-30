import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  BookOpen,
  Clock3,
  Play,
  Search,
  Code2,
  Database,
  Brain,
  Globe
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
    icon: Code2
  },
  {
    id: 2,
    title: "Java Programming",
    instructor: "Sarah Johnson",
    category: "Programming",
    progress: 40,
    lessons: "8 of 20 lessons",
    duration: "10 weeks",
    icon: Code2
  },
  {
    id: 3,
    title: "Database Management",
    instructor: "David Wilson",
    category: "Database",
    progress: 85,
    lessons: "17 of 20 lessons",
    duration: "8 weeks",
    icon: Database
  },
  {
    id: 4,
    title: "Python for Beginners",
    instructor: "Emily Brown",
    category: "Programming",
    progress: 25,
    lessons: "5 of 20 lessons",
    duration: "6 weeks",
    icon: Brain
  },
  {
    id: 5,
    title: "Frontend Development",
    instructor: "Michael Lee",
    category: "Development",
    progress: 55,
    lessons: "11 of 20 lessons",
    duration: "9 weeks",
    icon: Globe
  }
];

function Courses() {
    const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All Courses");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    "All Courses",
    "Development",
    "Programming",
    "Database"
  ];

  const filteredCourses = courseData.filter((course) => {
    const matchesCategory =
      activeCategory === "All Courses" ||
      course.category === activeCategory;

    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="courses-page">

      {/* Page Heading */}
      <div className="courses-header">
        <div>
          <span className="page-eyebrow">LEARNING CENTRE</span>
          <h1>My Courses</h1>
          <p>Continue your learning journey and develop new skills.</p>
        </div>

        <div className="course-count">
          <BookOpen size={20} />
          <div>
            <h3>05</h3>
            <span>Enrolled Courses</span>
          </div>
        </div>
      </div>

      {/* Course Summary */}
      <div className="course-summary">
        <div>
          <span>Total Courses</span>
          <h2>05</h2>
        </div>
        <div>
          <span>Completed Courses</span>
          <h2>00</h2>
        </div>
        <div>
          <span>In Progress</span>
          <h2>05</h2>
        </div>
        <div>
          <span>Learning Hours</span>
          <h2>18 hrs</h2>
        </div>
      </div>

      {/* Course Listing */}
      <section className="course-catalog">

        <div className="catalog-heading">
          <div>
            <h2>Your Learning Library</h2>
            <p>Explore and continue your enrolled courses.</p>
          </div>

          <div className="course-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search your courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="course-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "filter-btn active" : "filter-btn"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Course Cards */}
        <div className="courses-grid">
          {filteredCourses.map((course) => {
            const CourseIcon = course.icon;

            return (
              <article className="catalog-card" key={course.id}>

                <div className="catalog-card-art">
                  <CourseIcon size={45} strokeWidth={1.6} />
                  <span>{course.category}</span>
                </div>

                <div className="catalog-card-body">

                  <span className="catalog-category">
                    {course.category}
                  </span>

                  <h3>{course.title}</h3>

                  <p className="course-instructor">
                    Instructor: {course.instructor}
                  </p>

                  <div className="catalog-course-meta">
                    <span>
                      <BookOpen size={15} />
                      {course.lessons}
                    </span>
                    <span>
                      <Clock3 size={15} />
                      {course.duration}
                    </span>
                  </div>

                  <div className="catalog-progress-heading">
                    <span>Course Progress</span>
                    <strong>{course.progress}%</strong>
                  </div>

                  <div className="catalog-progress-track">
                    <div
                      className="catalog-progress-fill"
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>

                  <button
                        className="catalog-continue-btn"
                        onClick={() => navigate(`/courses/${course.id}`)}
                        >
                        <Play size={15} fill="currentColor" />
                        Continue Learning
                        </button>

                </div>
              </article>
            );
          })}
        </div>

        {filteredCourses.length === 0 && (
          <div className="empty-courses">
            <BookOpen size={35} />
            <h3>No courses found</h3>
            <p>Try another search or category.</p>
          </div>
        )}

      </section>
    </div>
  );
}

export default Courses;
