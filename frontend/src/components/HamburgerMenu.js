import React from 'react';
import './HamburgerMenu.css';

function HamburgerMenu({ isOpen, onToggle, user, onLogout }) {
  const menuItems = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: '📊',
    },
    {
      label: 'Employees',
      path: '/employees',
      icon: '👥',
      submenu: [
        { label: 'All Employees', path: '/employees/all' },
        { label: 'By Department', path: '/employees/department' },
        { label: 'By Class', path: '/employees/class' },
      ],
    },
    {
      label: 'Reports',
      path: '/reports',
      icon: '📈',
      submenu: [
        { label: 'Attendance Report', path: '/reports/attendance' },
        { label: 'Department Report', path: '/reports/department' },
      ],
    },
    {
      label: 'Settings',
      path: '/settings',
      icon: '⚙️',
    },
  ];

  return (
    <>
      {!isOpen && (
        <button className="hamburger-toggle" onClick={onToggle} aria-label="Toggle menu">
          <span className="hamburger-icon">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      )}

      <nav className={`hamburger-menu ${isOpen ? 'open' : ''}`}>
        <div className="menu-header">
          <h2>Menu</h2>
          <button className="close-button" onClick={onToggle} aria-label="Close menu">
            ✕
          </button>
        </div>

        <div className="user-info">
          <div className="user-avatar">
            {user?.username?.charAt(0).toUpperCase()}
          </div>
          <div className="user-details">
            <div className="user-name">{user?.username}</div>
            <div className="user-role">{user?.role}</div>
          </div>
        </div>

        <ul className="menu-list">
          {menuItems.map((item, index) => (
            <MenuItem key={index} item={item} />
          ))}
        </ul>

        <div className="menu-footer">
          <button className="logout-button" onClick={onLogout}>
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </nav>

      {isOpen && <div className="menu-overlay" onClick={onToggle}></div>}
    </>
  );
}

function MenuItem({ item }) {
  const [isSubmenuOpen, setIsSubmenuOpen] = React.useState(false);

  const hasSubmenu = item.submenu && item.submenu.length > 0;

  return (
    <li className="menu-item">
      <div
        className={`menu-item-link ${isSubmenuOpen ? 'active' : ''}`}
        onClick={() => hasSubmenu && setIsSubmenuOpen(!isSubmenuOpen)}
      >
        <span className="menu-icon">{item.icon}</span>
        <span className="menu-label">{item.label}</span>
        {hasSubmenu && (
          <span className={`submenu-arrow ${isSubmenuOpen ? 'open' : ''}`}>▼</span>
        )}
      </div>
      {hasSubmenu && isSubmenuOpen && (
        <ul className="submenu">
          {item.submenu.map((subItem, subIndex) => (
            <li key={subIndex} className="submenu-item">
              <a href={subItem.path} className="submenu-link" onClick={(e) => e.stopPropagation()}>
                {subItem.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export default HamburgerMenu;

