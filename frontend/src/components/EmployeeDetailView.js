import React from 'react';
import './EmployeeDetailView.css';

function EmployeeDetailView({ employee, onBack, user }) {
  if (!employee) return null;

  return (
    <div className="detail-container">
      <div className="detail-card">
        <button className="back-button" onClick={onBack}>
          ← Back to {user?.viewMode || 'View'}
        </button>

        <div className="detail-header">
          <div className="detail-avatar">
            {employee.name.charAt(0).toUpperCase()}
          </div>
          <div className="detail-title">
            <h1>{employee.name}</h1>
            <p>{employee.position}</p>
          </div>
        </div>

        <div className="detail-content">
          <div className="detail-section">
            <h2>Personal Information</h2>
            <div className="detail-grid">
              <div className="detail-item">
                <span className="detail-label">Employee ID</span>
                <span className="detail-value">{employee.id}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Age</span>
                <span className="detail-value">{employee.age} years</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email</span>
                <span className="detail-value">
                  <a href={`mailto:${employee.email}`}>{employee.email}</a>
                </span>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h2>Work Information</h2>
            <div className="detail-grid">
              <div className="detail-item">
                <span className="detail-label">Department</span>
                <span className="detail-value">
                  <span className="badge badge-department-large">{employee.department}</span>
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Class</span>
                <span className="detail-value">
                  <span className="badge badge-class-large">{employee.class}</span>
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Position</span>
                <span className="detail-value">{employee.position}</span>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h2>Attendance</h2>
            <div className="attendance-detail">
              <div className="attendance-visual">
                <div className="attendance-circle">
                  <svg className="attendance-svg" viewBox="0 0 120 120">
                    <circle
                      className="attendance-bg"
                      cx="60"
                      cy="60"
                      r="54"
                    />
                    <circle
                      className="attendance-progress"
                      cx="60"
                      cy="60"
                      r="54"
                      strokeDasharray={`${(employee.attendance / 100) * 339.29} 339.29`}
                      transform="rotate(-90 60 60)"
                    />
                  </svg>
                  <div className="attendance-percentage">
                    {employee.attendance.toFixed(1)}%
                  </div>
                </div>
              </div>
              <div className="attendance-info">
                <p>Current attendance rate</p>
                <div className="attendance-status">
                  {employee.attendance >= 90 ? (
                    <span className="status-excellent">Excellent</span>
                  ) : employee.attendance >= 75 ? (
                    <span className="status-good">Good</span>
                  ) : (
                    <span className="status-needs-improvement">Needs Improvement</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h2>Subjects</h2>
            <div className="subjects-list">
              {employee.subjects.map((subject, index) => (
                <div key={index} className="subject-card">
                  <span className="subject-icon">📚</span>
                  <span className="subject-name">{subject}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="detail-section">
            <h2>Timeline</h2>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="timeline-title">Created</div>
                  <div className="timeline-date">
                    {new Date(employee.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="timeline-title">Last Updated</div>
                  <div className="timeline-date">
                    {new Date(employee.updatedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDetailView;

