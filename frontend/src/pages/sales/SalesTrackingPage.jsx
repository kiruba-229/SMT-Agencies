import React, { useState } from 'react';
import styled from 'styled-components';
import { useQuery } from '@tanstack/react-query';

const SalesContainer = styled.div`
  padding: 20px;
`;

const Filters = styled.div`
  background: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  margin-bottom: 20px;
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
`;

const FilterInput = styled.input`
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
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
  margin-bottom: 20px;
`;

const SummaryCards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

const SummaryCard = styled.div`
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  text-align: center;
  border-top: 4px solid #3498db;
`;

const SummaryValue = styled.h2`
  margin: 10px 0;
  color: #3498db;
  font-size: 2em;
`;

const SummaryLabel = styled.p`
  color: #7f8c8d;
  margin: 0;
  font-size: 0.9em;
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

const ActionButton = styled.button`
  background-color: ${props => props.variant === 'primary' ? '#3498db' : props.variant === 'danger' ? '#e74c3c' : '#95a5a6'};
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 5px;
  
  &:hover {
    opacity: 0.9;
  }
`;

// Mock data for sales
const mockSalesData = [
  { id: 1, agentName: 'John Smith', product: 'Nescafé Gold', amount: 25000, date: '2024-01-15', status: 'Completed' },
  { id: 2, agentName: 'Emma Johnson', product: 'Maggi Noodles', amount: 35000, date: '2024-01-16', status: 'Pending' },
  { id: 3, agentName: 'Michael Brown', product: 'KitKat Chocolate', amount: 18000, date: '2024-01-17', status: 'Completed' },
  { id: 4, agentName: 'Sarah Davis', product: 'Nestlé Pure Life Water', amount: 42000, date: '2024-01-18', status: 'In Progress' },
  { id: 5, agentName: 'David Wilson', product: 'Quality Street', amount: 30000, date: '2024-01-19', status: 'Completed' },
];

const fetchSalesData = async () => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockSalesData;
};

const SalesTrackingPage = () => {
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  const { data: salesData, isLoading, isError } = useQuery({
    queryKey: ['sales', filter, statusFilter],
    queryFn: fetchSalesData,
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading sales data</div>;

  const filteredData = salesData?.filter(sale => {
    const matchesFilter = sale.agentName.toLowerCase().includes(filter.toLowerCase()) ||
                          sale.product.toLowerCase().includes(filter.toLowerCase());
    const matchesStatus = statusFilter === 'all' || sale.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesFilter && matchesStatus;
  }) || [];

  return (
    <SalesContainer>
      <h1>Sales Tracking</h1>
      
      <SummaryCards>
        <SummaryCard>
          <SummaryValue>{filteredData.reduce((sum, sale) => sum + sale.amount, 0).toLocaleString('en-US', {style: 'currency', currency: 'USD'})}</SummaryValue>
          <SummaryLabel>Total Revenue</SummaryLabel>
        </SummaryCard>
        
        <SummaryCard>
          <SummaryValue>{filteredData.length}</SummaryValue>
          <SummaryLabel>Total Sales</SummaryLabel>
        </SummaryCard>
        
        <SummaryCard>
          <SummaryValue>{filteredData.filter(sale => sale.status === 'Completed').length}</SummaryValue>
          <SummaryLabel>Completed</SummaryLabel>
        </SummaryCard>
        
        <SummaryCard>
          <SummaryValue>{filteredData.filter(sale => sale.status === 'Pending').length}</SummaryValue>
          <SummaryLabel>Pending</SummaryLabel>
        </SummaryCard>
      </SummaryCards>
      
      <Filters>
        <div>
          <label>Search: </label>
          <FilterInput 
            type="text" 
            placeholder="Search agents or products..." 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
        
        <div>
          <label>Status: </label>
          <FilterSelect 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="in progress">In Progress</option>
          </FilterSelect>
        </div>
      </Filters>
      
      <TableContainer>
        <StyledTable>
          <thead>
            <tr>
              <th>ID</th>
              <th>Agent Name</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map(sale => (
              <tr key={sale.id}>
                <td>{sale.id}</td>
                <td>{sale.agentName}</td>
                <td>{sale.product}</td>
                <td>${sale.amount.toLocaleString()}</td>
                <td>{sale.date}</td>
                <td>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    backgroundColor: 
                      sale.status === 'Completed' ? '#d4edda' : 
                      sale.status === 'Pending' ? '#fff3cd' : 
                      '#cce5ff',
                    color: 
                      sale.status === 'Completed' ? '#155724' : 
                      sale.status === 'Pending' ? '#856404' : 
                      '#004085'
                  }}>
                    {sale.status}
                  </span>
                </td>
                <td>
                  <ActionButton variant="primary">Edit</ActionButton>
                  <ActionButton variant="danger">Delete</ActionButton>
                </td>
              </tr>
            ))}
          </tbody>
        </StyledTable>
      </TableContainer>
    </SalesContainer>
  );
};

export default SalesTrackingPage;