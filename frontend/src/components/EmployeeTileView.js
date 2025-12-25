import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { gql } from '@apollo/client';
import './EmployeeTileView.css';

const DELETE_EMPLOYEE = gql`
  mutation DeleteEmployee($id: ID!) {
    deleteEmployee(id: $id)
  }
`;

function EmployeeTileView({ employees, loading, onEmployeeClick, totalPages, currentPage, onPageChange, user, onRefetch }) {
  const [deleteEmployee] = useMutation(DELETE_EMPLOYEE);
  const [showMenuId, setShowMenuId] = useState(null);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await deleteEmployee({ variables: { id } });
        onRefetch();
      } catch (error) {
        alert('Error deleting employee: ' + error.message);
      }
    }
    setShowMenuId(null);
  };

  const handleFlag = (id, e) => {
    e.stopPropagation();
    alert(`Flagging employee ${id}`);
    setShowMenuId(null);
  };

  const handleEdit = (employee, e) => {
    e.stopPropagation();
    alert(`Edit functionality for ${employee.name} - Coming soon!`);
    setShowMenuId(null);
  };

  if (loading) {
    return (
      <div className="tile-loading">
        <div className="spinner"></div>
        <p>Loading employees...</p>
      </div>
    );
  }

  if (employees.length === 0) {
    return (
      <div className="tile-empty">
        <p>No employees found</p>
      </div>
    );
  }

  return (
    <div className="tile-container">
      <div className="tile-grid">
        {employees.map((employee) => (
          <div
            key={employee.id}
            className="employee-tile"
            onClick={() => onEmployeeClick(employee)}
          >
            <div className="tile-header">
              <div className="tile-avatar">
                {employee.name.charAt(0).toUpperCase()}
              </div>
              <div className="tile-title">
                <h3>{employee.name}</h3>
                <p>{employee.position}</p>
              </div>
              {user?.role === 'ADMIN' && (
                <div className="tile-menu">
                  <button
                    className="menu-trigger"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowMenuId(showMenuId === employee.id ? null : employee.id);
                    }}
                  >
                    ⋮
                  </button>
                  {showMenuId === employee.id && (
                    <div className="menu-dropdown" onClick={(e) => e.stopPropagation()}>
                      <button onClick={(e) => handleEdit(employee, e)} className="menu-item">
                        ✏️ Edit
                      </button>
                      <button onClick={(e) => handleFlag(employee.id, e)} className="menu-item">
                        🚩 Flag
                      </button>
                      <button
                        onClick={(e) => handleDelete(employee.id, e)}
                        className="menu-item danger"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="tile-body">
              <div className="tile-info-row">
                <span className="info-label">Age:</span>
                <span className="info-value">{employee.age}</span>
              </div>
              <div className="tile-info-row">
                <span className="info-label">Department:</span>
                <span className="info-value badge badge-department">{employee.department}</span>
              </div>
              <div className="tile-info-row">
                <span className="info-label">Class:</span>
                <span className="info-value badge badge-class">{employee.class}</span>
              </div>
              <div className="tile-info-row">
                <span className="info-label">Attendance:</span>
                <div className="attendance-container">
                  <div className="attendance-bar-small">
                    <div
                      className="attendance-fill-small"
                      style={{ width: `${employee.attendance}%` }}
                    ></div>
                  </div>
                  <span className="attendance-percent">{employee.attendance.toFixed(1)}%</span>
                </div>
              </div>
              <div className="tile-info-row">
                <span className="info-label">Email:</span>
                <span className="info-value email">{employee.email}</span>
              </div>
            </div>

            <div className="tile-footer">
              <div className="subjects-preview">
                {employee.subjects.slice(0, 3).map((subject, idx) => (
                  <span key={idx} className="subject-chip">
                    {subject}
                  </span>
                ))}
                {employee.subjects.length > 3 && (
                  <span className="subject-more">+{employee.subjects.length - 3}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="page-button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            ← Previous
          </button>
          <div className="page-info">
            Page {currentPage} of {totalPages}
          </div>
          <button
            className="page-button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}

export default EmployeeTileView;

