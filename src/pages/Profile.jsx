
import { useState } from "react";

import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  CalendarDays,
  BookOpen,
  Award,
  Clock3,
  Pencil,
  BriefcaseBusiness,
  X,
  Save
} from "lucide-react";

function Profile() {

  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Student Name",
    email: "student@example.com",
    phone: "",
    location: "",
    qualification: "Undergraduate",
    department: "Computer Applications",
    year: "2026 - 2027",
    studentId: "LS2026001"
  });

  const [formData, setFormData] = useState(profile);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleEdit = () => {
    setFormData(profile);
    setIsEditing(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setProfile(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
  };

  return (
    <div className="profile-page">

      {/* Page Header */}
      <div className="profile-header">
        <span className="page-eyebrow">STUDENT ACCOUNT</span>
        <h1>My Profile</h1>
        <p>Manage your personal information and learning journey.</p>
      </div>

      {/* Profile Overview */}
      <section className="profile-overview">

        <div className="profile-main-info">

          <div className="profile-avatar">
            {profile.name.charAt(0).toUpperCase()}
          </div>

          <div className="profile-name">
            <h2>{profile.name}</h2>
            <p>Student Account</p>

            <span className="profile-role">
              <GraduationCap size={15} />
              Learner
            </span>
          </div>

        </div>

        <button
          className="edit-profile-btn"
          onClick={handleEdit}
        >
          <Pencil size={15} />
          Edit Profile
        </button>

      </section>

      {/* Learning Statistics */}
      <section className="profile-stats">

        <div className="profile-stat-card">
          <BookOpen size={22} />
          <div>
            <h3>04</h3>
            <p>Enrolled Courses</p>
          </div>
        </div>

        <div className="profile-stat-card">
          <Award size={22} />
          <div>
            <h3>12</h3>
            <p>Lessons Completed</p>
          </div>
        </div>

        <div className="profile-stat-card">
          <Clock3 size={22} />
          <div>
            <h3>18 hrs</h3>
            <p>Learning Time</p>
          </div>
        </div>

      </section>

      {/* Personal Information */}
      <section className="profile-details-card">

        <div className="profile-section-heading">
          <div>
            <h2>Personal Information</h2>
            <p>Your basic account details.</p>
          </div>
          <UserRound size={21} />
        </div>

        <div className="profile-details-grid">

          <div className="profile-detail">
            <span><UserRound size={16} /> Full Name</span>
            <strong>{profile.name}</strong>
          </div>

          <div className="profile-detail">
            <span><Mail size={16} /> Email Address</span>
            <strong>{profile.email}</strong>
          </div>

          <div className="profile-detail">
            <span><Phone size={16} /> Phone Number</span>
            <strong>{profile.phone || "Not added"}</strong>
          </div>

          <div className="profile-detail">
            <span><MapPin size={16} /> Location</span>
            <strong>{profile.location || "Not added"}</strong>
          </div>

        </div>

      </section>

      {/* Academic Information */}
      <section className="profile-details-card">

        <div className="profile-section-heading">
          <div>
            <h2>Academic Information</h2>
            <p>Your educational background.</p>
          </div>
          <GraduationCap size={23} />
        </div>

        <div className="profile-details-grid">

          <div className="profile-detail">
            <span><GraduationCap size={16} /> Qualification</span>
            <strong>{profile.qualification}</strong>
          </div>

          <div className="profile-detail">
            <span><BookOpen size={16} /> Department</span>
            <strong>{profile.department}</strong>
          </div>

          <div className="profile-detail">
            <span><CalendarDays size={16} /> Academic Year</span>
            <strong>{profile.year}</strong>
          </div>

          <div className="profile-detail">
            <span><BriefcaseBusiness size={16} /> Student ID</span>
            <strong>{profile.studentId}</strong>
          </div>

        </div>

      </section>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="profile-modal-overlay">

          <div className="profile-modal">

            <div className="profile-modal-header">
              <div>
                <h2>Edit Profile</h2>
                <p>Update your personal information.</p>
              </div>

              <button
                className="modal-close-btn"
                onClick={handleCancel}
                type="button"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave}>

              <div className="profile-form-grid">

                <div className="profile-form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="profile-form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="profile-form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                  />
                </div>

                <div className="profile-form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Enter your location"
                  />
                </div>

              </div>

              <div className="profile-modal-actions">

                <button
                  type="button"
                  className="cancel-profile-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-profile-btn"
                >
                  <Save size={16} />
                  Save Changes
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default Profile;
