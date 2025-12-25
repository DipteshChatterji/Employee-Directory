import React, { useState, useEffect } from 'react';
import { useMutation } from '@apollo/client';
import { gql } from '@apollo/client';
import './EmployeeGridView.css';

const DELETE_EMPLOYEE = gql`
  mutation DeleteEmployee($id: ID!) {
    deleteEmployee(id: $id)
  }
`;

function EmployeeGridView({ employees, loading, onEmployeeClick, totalPages, currentPage, onPageChange, user, onRefetch }) {
  const [deleteEmployee] = useMutation(DELETE_EMPLOYEE);
  const [showMenuId, setShowMenuId] = useState(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if click is outside any menu dropdown or trigger
      const isMenuElement = event.target.closest('.grid-menu');
      if (!isMenuElement && showMenuId) {
        setShowMenuId(null);
      }
    };

    if (showMenuId) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showMenuId]);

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
      <div className="grid-loading">
        <div className="spinner"></div>
        <p>Loading employees...</p>
      </div>
    );
  }

  if (employees.length === 0) {
    return (
      <div className="grid-empty">
        <p>No employees found</p>
      </div>
    );
  }

  const columns = [
    { key: 'id', label: 'ID', width: '80px' },
    { key: 'name', label: 'Name', width: '150px' },
    { key: 'age', label: 'Age', width: '80px' },
    { key: 'class', label: 'Class', width: '120px' },
    { key: 'department', label: 'Department', width: '130px' },
    { key: 'position', label: 'Position', width: '150px' },
    { key: 'email', label: 'Email', width: '200px' },
    { key: 'subjects', label: 'Subjects', width: '200px' },
    { key: 'attendance', label: 'Attendance %', width: '120px' },
    { key: 'actions', label: 'Actions', width: '140px' },
  ];

  return (
    <div className="grid-container">
      <div className="grid-wrapper">
        <table className="employee-grid">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key} style={{ width: col.width }}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id} onClick={() => onEmployeeClick(employee)} className="grid-row">
                <td>{employee.id}</td>
                <td>
                  <div className="name-cell">
                    <strong>{employee.name}</strong>
                  </div>
                </td>
                <td>{employee.age}</td>
                <td>
                  <span className="badge badge-class">{employee.class}</span>
                </td>
                <td>
                  <span className="badge badge-department">{employee.department}</span>
                </td>
                <td>{employee.position}</td>
                <td>
                  <a href={`mailto:${employee.email}`} onClick={(e) => e.stopPropagation()}>
                    {employee.email}
                  </a>
                </td>
                <td>
                  <div className="subjects-cell">
                    {employee.subjects.slice(0, 2).map((subject, idx) => (
                      <span key={idx} className="subject-tag">
                        {subject}
                      </span>
                    ))}
                    {employee.subjects.length > 2 && (
                      <span className="subject-more">+{employee.subjects.length - 2}</span>
                    )}
                  </div>
                </td>
                <td>
                  <div className="attendance-cell">
                    <div className="attendance-bar">
                      <div
                        className="attendance-fill"
                        style={{ width: `${employee.attendance}%` }}
                      ></div>
                    </div>
                    <span className="attendance-value">{employee.attendance.toFixed(1)}%</span>
                  </div>
                </td>
                <td onClick={(e) => e.stopPropagation()}>
                  <div className="grid-actions-cell">
                    <button
                      className="view-button"
                      onClick={() => onEmployeeClick(employee)}
                      title="View Details"
                    >
                      👁️
                    </button>
                    {user?.role === 'ADMIN' && (
                      <div className="grid-menu">
                        <button
                          className="menu-trigger"
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowMenuId(showMenuId === employee.id ? null : employee.id);
                          }}
                          title="More Options"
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
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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

export default EmployeeGridView;

