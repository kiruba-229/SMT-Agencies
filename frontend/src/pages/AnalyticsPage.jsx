import React, { useState } from 'react';
import styled from 'styled-components';
import { useQuery } from '@tanstack/react-query';

const AnalyticsContainer = styled.div`
  padding: 20px;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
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

const ChartContainer = styled.div`
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  margin-bottom: 20px;
`;

const ChartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const ChartTitle = styled.h3`
  margin: 0;
  color: #2c3e50;
`;

const FilterSelect = styled.select`
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
`;

const TableContainer = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  overflow: hidden;
  margin-top: 20px;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  
  th, td {
    padding: 12px 15px;
    text-align: left;
    border-bottom: 1px solid #eee;
  }
  
  th {
    background-color: #f8f9fa;
    font-weight: bold;
  }
  
  tr:hover {
    background-color: #f5f5f5;
  }
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 20px;
  background-color: #ecf0f1;
  border-radius: 10px;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  background-color: ${props => {
    if (props.percentage >= 80) return '#2ecc71';
    if (props.percentage >= 60) return '#f39c12';
    return '#e74c3c';
  }};
  width: ${props => props.percentage}%;
  transition: width 0.3s ease;
`;

const Button = styled.button`
  background-color: ${props => props.variant === 'primary' ? '#3498db' : '#95a5a6'};
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  margin: 0 5px;
  
  &:hover {
    opacity: 0.9;
  }
`;

// Mock data for analytics
const mockAnalyticsData = {
  topPerformingAgents: [
    { id: 1, agentName: 'John Smith', sales: 125000, orders: 42, commission: 18750 },
    { id: 2, agentName: 'Emma Johnson', sales: 98000, orders: 35, commission: 14700 },
    { id: 3, agentName: 'Sarah Davis', sales: 87500, orders: 28, commission: 13125 },
    { id: 4, agentName: 'Michael Brown', sales: 65200, orders: 22, commission: 9780 },
    { id: 5, agentName: 'David Wilson', sales: 54300, orders: 18, commission: 8145 }
  ],
  topSellingProducts: [
    { id: 1, productName: 'Nescafé Gold', sales: 45000, unitsSold: 3461, revenueShare: 35 },
    { id: 2, productName: 'Maggi Noodles', sales: 32000, unitsSold: 12851, revenueShare: 25 },
    { id: 3, productName: 'KitKat Chocolate', sales: 28000, unitsSold: 21705, revenueShare: 22 },
    { id: 4, productName: 'Nestlé Pure Life Water', sales: 15000, unitsSold: 15151, revenueShare: 12 },
    { id: 5, productName: 'Quality Street', sales: 8000, unitsSold: 2070, revenueShare: 6 }
  ],
  monthlyPerformance: [
    { month: 'Jan 2024', sales: 125000, orders: 145, agents: 28 },
    { month: 'Dec 2023', sales: 98000, orders: 112, agents: 25 },
    { month: 'Nov 2023', sales: 87500, orders: 98, agents: 22 },
    { month: 'Oct 2023', sales: 112000, orders: 132, agents: 26 },
    { month: 'Sep 2023', sales: 78000, orders: 89, agents: 20 },
    { month: 'Aug 2023', sales: 95000, orders: 105, agents: 23 }
  ]
};

const fetchAnalyticsData = async () => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockAnalyticsData;
};

const AnalyticsPage = () => {
  const [timeFilter, setTimeFilter] = useState('6months');
  const [activeTab, setActiveTab] = useState('agents');
  
  const { data: analyticsData, isLoading, isError } = useQuery({
    queryKey: ['analytics', timeFilter],
    queryFn: fetchAnalyticsData,
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading analytics data</div>;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getMaxValue = (data, field) => {
    return Math.max(...data.map(item => item[field]));
  };

  return (
    <AnalyticsContainer>
      <h1>Performance Analytics</h1>
      
      <StatsGrid>
        <StatCard>
          <StatValue>{formatCurrency(analyticsData.monthlyPerformance[0].sales)}</StatValue>
          <StatLabel>This Month Revenue</StatLabel>
        </StatCard>
        
        <StatCard>
          <StatValue>{analyticsData.monthlyPerformance[0].orders}</StatValue>
          <StatLabel>Orders Processed</StatLabel>
        </StatCard>
        
        <StatCard>
          <StatValue>{analyticsData.monthlyPerformance[0].agents}</StatValue>
          <StatLabel>Active Agents</StatLabel>
        </StatCard>
        
        <StatCard>
          <StatValue>12.5%</StatValue>
          <StatLabel>Growth Rate</StatLabel>
        </StatCard>
      </StatsGrid>
      
      <ChartContainer>
        <ChartHeader>
          <ChartTitle>Performance Overview</ChartTitle>
          <FilterSelect 
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
          >
            <option value="1month">Last Month</option>
            <option value="3months">Last 3 Months</option>
            <option value="6months">Last 6 Months</option>
            <option value="1year">Last Year</option>
          </FilterSelect>
        </ChartHeader>
        
        <div style={{ height: '300px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', padding: '20px 0' }}>
          {analyticsData.monthlyPerformance.slice(0, 6).map((month, index) => (
            <div key={index} style={{ textAlign: 'center', width: '60px' }}>
              <div style={{ 
                height: `${(month.sales / getMaxValue(analyticsData.monthlyPerformance, 'sales')) * 200}px`,
                width: '40px',
                backgroundColor: '#3498db',
                margin: '0 auto 10px',
                borderRadius: '4px 4px 0 0'
              }}></div>
              <div style={{ fontSize: '12px', color: '#7f8c8d' }}>{month.month.split(' ')[0]}</div>
              <div style={{ fontSize: '10px', color: '#95a5a6' }}>{formatCurrency(month.sales).replace('$', '')}</div>
            </div>
          ))}
        </div>
      </ChartContainer>
      
      <div style={{ display: 'flex', marginBottom: '20px' }}>
        <Button 
          variant={activeTab === 'agents' ? 'primary' : 'secondary'}
          onClick={() => setActiveTab('agents')}
        >
          Top Performing Agents
        </Button>
        <Button 
          variant={activeTab === 'products' ? 'primary' : 'secondary'}
          onClick={() => setActiveTab('products')}
        >
          Best Selling Products
        </Button>
      </div>
      
      <TableContainer>
        <StyledTable>
          <thead>
            <tr>
              {activeTab === 'agents' ? (
                <>
                  <th>Rank</th>
                  <th>Agent Name</th>
                  <th>Total Sales</th>
                  <th>Orders</th>
                  <th>Commission Earned</th>
                  <th>Performance</th>
                </>
              ) : (
                <>
                  <th>Rank</th>
                  <th>Product Name</th>
                  <th>Total Sales</th>
                  <th>Units Sold</th>
                  <th>Revenue Share</th>
                  <th>Market Penetration</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {(activeTab === 'agents' ? analyticsData.topPerformingAgents : analyticsData.topSellingProducts)
              .slice(0, 5)
              .map((item, index) => (
                <tr key={item.id}>
                  <td>#{index + 1}</td>
                  <td>{item.agentName || item.productName}</td>
                  <td>{formatCurrency(item.sales)}</td>
                  <td>{item.orders || item.unitsSold}</td>
                  <td>{formatCurrency(item.commission || (item.sales * 0.15))}</td>
                  <td>
                    <ProgressBar>
                      <ProgressFill 
                        percentage={activeTab === 'agents' ? 
                          (item.sales / getMaxValue(analyticsData.topPerformingAgents, 'sales')) * 100 :
                          item.revenueShare
                        }
                      />
                    </ProgressBar>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </StyledTable>
      </TableContainer>
    </AnalyticsContainer>
  );
};

export default AnalyticsPage;