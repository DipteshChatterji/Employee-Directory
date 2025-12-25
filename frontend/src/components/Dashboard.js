import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { gql } from '@apollo/client';
import HamburgerMenu from './HamburgerMenu';
import HorizontalMenu from './HorizontalMenu';
import EmployeeGridView from './EmployeeGridView';
import EmployeeTileView from './EmployeeTileView';
import EmployeeDetailView from './EmployeeDetailView';
import './Dashboard.css';

const GET_EMPLOYEES = gql`
  query GetEmployeesPaginated(
    $page: Int!
    $limit: Int!
    $filter: EmployeeFilter
    $sort: SortInput
  ) {
    employeesPaginated(
      page: $page
      limit: $limit
      filter: $filter
      sort: $sort
    ) {
      employees {
        id
        name
        age
        class
        subjects
        attendance
        email
        department
        position
        createdAt
        updatedAt
      }
      totalCount
      totalPages
      currentPage
      hasNextPage
      hasPreviousPage
    }
  }
`;

function Dashboard({ user, onLogout }) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'tile'
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState({});
  const [sort, setSort] = useState({ field: 'NAME', order: 'ASC' });
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { data, loading, error, refetch } = useQuery(GET_EMPLOYEES, {
    variables: {
      page: currentPage,
      limit: 10,
      filter: Object.keys(filter).length > 0 ? filter : null,
      sort: sort,
    },
    fetchPolicy: 'cache-and-network',
  });

  const handleEmployeeClick = (employee) => {
    setSelectedEmployee(employee);
  };

  const handleBackToView = () => {
    setSelectedEmployee(null);
  };

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
    setSelectedEmployee(null);
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setCurrentPage(1);
  };

  const handleSortChange = (newSort) => {
    setSort(newSort);
  };

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="error-container">
          <h2>Error loading employees</h2>
          <p>{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <HamburgerMenu
        isOpen={isMenuOpen}
        onToggle={() => setIsMenuOpen(!isMenuOpen)}
        user={user}
        onLogout={onLogout}
      />

      <div className={`dashboard-content ${isMenuOpen ? 'menu-open' : ''}`}>
        <HorizontalMenu
          viewMode={viewMode}
          onViewModeChange={handleViewModeChange}
          onFilterChange={handleFilterChange}
          onSortChange={handleSortChange}
          currentSort={sort}
        />

        <div className="dashboard-main">
          {selectedEmployee ? (
            <EmployeeDetailView
              employee={selectedEmployee}
              onBack={handleBackToView}
              user={user}
            />
          ) : (
            <>
              {viewMode === 'grid' ? (
                <EmployeeGridView
                  employees={data?.employeesPaginated?.employees || []}
                  loading={loading}
                  onEmployeeClick={handleEmployeeClick}
                  totalPages={data?.employeesPaginated?.totalPages || 0}
                  currentPage={currentPage}
                  onPageChange={setCurrentPage}
                  user={user}
                  onRefetch={refetch}
                />
              ) : (
                <EmployeeTileView
                  employees={data?.employeesPaginated?.employees || []}
                  loading={loading}
                  onEmployeeClick={handleEmployeeClick}
                  totalPages={data?.employeesPaginated?.totalPages || 0}
                  currentPage={currentPage}
                  onPageChange={setCurrentPage}
                  user={user}
                  onRefetch={refetch}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

