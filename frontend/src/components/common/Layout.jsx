import { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../../contexts/AuthContext';

const LayoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
`;

const Sidebar = styled.div`
  width: 250px;
  background: linear-gradient(180deg, #1a365d, #2c3e50);
  color: white;
  padding: 20px 0;
  box-shadow: 2px 0 5px rgba(0,0,0,0.1);
`;

const LogoContainer = styled.div`
  text-align: center;
  padding: 0 20px 20px;
  border-bottom: 1px solid #34495e;
  margin-bottom: 20px;
`;

const Logo = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: #3498db;
  margin-bottom: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  img {
    height: 40px;
    margin-right: 10px;
  }
`;

const Tagline = styled.div`
  font-size: 12px;
  color: #bdc3c7;
  text-align: center;
`;

const SidebarItem = styled(NavLink)`
  display: block;
  color: white;
  padding: 12px 20px;
  text-decoration: none;
  transition: background-color 0.3s;
  
  &:hover {
    background-color: #34495e;
  }
  
  &.active, &[aria-current="page"] {
    background-color: #3498db;
    border-left: 4px solid #f1c40f;
  }
`;

const MainContent = styled.div`
  flex: 1;
  padding: 20px;
  background-color: #f8f9fa;
`;

const Header = styled.header`
  background: linear-gradient(90deg, #ffffff, #f8f9fa);
  padding: 15px 20px;
  margin-bottom: 20px;
  border-radius: 5px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h1`
  margin: 0;
  color: #2c3e50;
  display: flex;
  align-items: center;
  
  img {
    height: 30px;
    margin-right: 10px;
  }
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const UserInfo = styled.div`
  text-align: right;
  font-size: 14px;

  .user-name {
    color: #2c3e50;
    font-weight: 600;
  }

  .user-email {
    color: #7f8c8d;
    font-size: 12px;
  }
`;

const LogoutButton = styled.button`
  padding: 8px 16px;
  background-color: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s;

  &:hover {
    background-color: #c0392b;
  }
`;

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <LayoutContainer>
      <Sidebar>
        <LogoContainer>
          <Logo>
            <img src="/nestle-logo-placeholder.png" alt="Nestlé Logo" onError={(e) => {e.target.style.display='none';}} />
            SMT Agencies
          </Logo>
          <Tagline>Partnering Excellence with Nestlé</Tagline>
        </LogoContainer>
        <nav>
          <SidebarItem to="/dashboard">Dashboard</SidebarItem>
          <SidebarItem to="/sales">Sales Tracking</SidebarItem>
          <SidebarItem to="/import-export">Import/Export</SidebarItem>
          <SidebarItem to="/products">Products</SidebarItem>
          <SidebarItem to="/inventory">Inventory</SidebarItem>
          <SidebarItem to="/orders">Orders</SidebarItem>
          <SidebarItem to="/analytics">Analytics</SidebarItem>
          <SidebarItem to="/compliance">Compliance</SidebarItem>
        </nav>
      </Sidebar>
      
      <MainContent>
        <Header>
          <Title>
            <img src="/nestle-logo-placeholder.png" alt="Nestlé Logo" onError={(e) => {e.target.style.display='none';}} />
            SMT Agencies Platform
          </Title>
          <HeaderRight>
            <UserInfo>
              <div className="user-name">{user?.name || 'User'}</div>
              <div className="user-email">{user?.email}</div>
            </UserInfo>
            <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
          </HeaderRight>
        </Header>
        <Outlet />
      </MainContent>
    </LayoutContainer>
  );
};

export default Layout;