import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const DashboardContainer = styled.div`
  padding: 20px;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

const Banner = styled.div`
  background: linear-gradient(135deg, #1a365d, #2c3e50);
  color: white;
  padding: 30px;
  border-radius: 8px;
  margin-bottom: 30px;
  text-align: center;
  
  h2 {
    margin: 0 0 10px 0;
  }
  
  p {
    margin: 0;
    opacity: 0.9;
  }
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

const FeatureCard = styled.div`
  background: white;
  padding: 25px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  text-align: center;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
  
  h3 {
    color: #2c3e50;
    margin-top: 0;
  }
  
  p {
    color: #7f8c8d;
  }
`;

const Icon = styled.div`
  font-size: 2.5em;
  margin-bottom: 15px;
  color: #3498db;
`;

const StatCard = styled.div`
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  text-align: center;
`;

const StatValue = styled.h2`
  margin: 10px 0;
  color: #3498db;
`;

const StatLabel = styled.p`
  color: #7f8c8d;
  margin: 0;
`;

const QuickLinks = styled.div`
  margin-top: 30px;
`;

const LinkButton = styled(Link)`
  display: inline-block;
  background-color: #3498db;
  color: white;
  padding: 10px 20px;
  margin-right: 10px;
  margin-bottom: 10px;
  text-decoration: none;
  border-radius: 5px;
  transition: background-color 0.3s;
  
  &:hover {
    background-color: #2980b9;
  }
`;

const DashboardPage = () => {
  return (
    <DashboardContainer>
      <Banner>
        <h2>SMT Agencies Dashboard</h2>
        <p>Partnering Excellence with Nestlé Food Products</p>
      </Banner>
      
      <StatsGrid>
        <StatCard>
          <StatValue>128</StatValue>
          <StatLabel>Total Agents</StatLabel>
        </StatCard>
        
        <StatCard>
          <StatValue>42</StatValue>
          <StatLabel>Active Sales</StatLabel>
        </StatCard>
        
        <StatCard>
          <StatValue>24</StatValue>
          <StatLabel>Products</StatLabel>
        </StatCard>
        
        <StatCard>
          <StatValue>$84,250</StatValue>
          <StatLabel>Revenue</StatLabel>
        </StatCard>
      </StatsGrid>
      
      <FeatureGrid>
        <FeatureCard>
          <Icon>📦</Icon>
          <h3>Product Management</h3>
          <p>Manage Nestlé food products and inventory</p>
        </FeatureCard>
        
        <FeatureCard>
          <Icon>👥</Icon>
          <h3>Agent Management</h3>
          <p>Track and manage partner agents</p>
        </FeatureCard>
        
        <FeatureCard>
          <Icon>📊</Icon>
          <h3>Analytics</h3>
          <p>Monitor performance and sales trends</p>
        </FeatureCard>
      </FeatureGrid>
      
      <h2>Quick Actions</h2>
      <QuickLinks>
        <LinkButton to="/sales">Track Sales</LinkButton>
        <LinkButton to="/import-export">Import/Export Data</LinkButton>
        
        <LinkButton to="/inventory">Inventory</LinkButton>
        <LinkButton to="/orders">Orders</LinkButton>
        <LinkButton to="/analytics">Analytics</LinkButton>
        <LinkButton to="/compliance">Compliance</LinkButton>
      </QuickLinks>
    </DashboardContainer>
  );
};

export default DashboardPage;