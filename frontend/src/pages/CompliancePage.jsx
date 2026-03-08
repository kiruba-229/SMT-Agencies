import React, { useState } from 'react';
import styled from 'styled-components';
import { useQuery } from '@tanstack/react-query';

const ComplianceContainer = styled.div`
  padding: 20px;
`;

const ComplianceCard = styled.div`
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  margin-bottom: 20px;
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
`;

const CardTitle = styled.h3`
  margin: 0;
  color: #2c3e50;
`;

const StatusBadge = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
`;

const RequirementList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const RequirementItem = styled.li`
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  &:last-child {
    border-bottom: none;
  }
`;

const RequirementText = styled.div`
  flex: 1;
`;

const RequirementTitle = styled.h4`
  margin: 0 0 5px 0;
  color: #34495e;
`;

const RequirementDesc = styled.p`
  margin: 0;
  color: #7f8c8d;
  font-size: 14px;
`;

const DueDate = styled.span`
  margin-left: 15px;
  padding: 4px 8px;
  background-color: ${props => {
    const date = new Date(props.children);
    const today = new Date();
    const diffDays = Math.ceil((date - today) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return '#f8d7da';
    if (diffDays <= 7) return '#fff3cd';
    return '#d4edda';
  }};
  color: ${props => {
    const date = new Date(props.children);
    const today = new Date();
    const diffDays = Math.ceil((date - today) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return '#721c24';
    if (diffDays <= 7) return '#856404';
    return '#155724';
  }};
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
`;

const Button = styled.button`
  background-color: ${props => props.variant === 'primary' ? '#3498db' : props.variant === 'success' ? '#2ecc71' : props.variant === 'warning' ? '#f39c12' : props.variant === 'danger' ? '#e74c3c' : '#95a5a6'};
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  margin: 0 5px;
  font-weight: 500;
  transition: all 0.2s ease;
  
  &:hover {
    opacity: 0.85;
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const FilterBar = styled.div`
  background: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  margin-bottom: 20px;
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
`;

const FilterSelect = styled.select`
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
`;

// Mock data for compliance requirements
const mockComplianceData = {
  foodSafety: [
    { id: 1, title: 'HACCP Certification', description: 'Hazard Analysis Critical Control Point certification for food handling', dueDate: '2024-03-15', status: 'Compliant', priority: 'High' },
    { id: 2, title: 'Temperature Monitoring', description: 'Regular temperature checks for refrigerated products', dueDate: '2024-02-28', status: 'Pending', priority: 'High' },
    { id: 3, title: 'Staff Food Safety Training', description: 'Annual food safety training for all staff members', dueDate: '2024-04-30', status: 'In Progress', priority: 'Medium' },
    { id: 4, title: 'Sanitation Protocols', description: 'Daily cleaning and sanitization procedures', dueDate: '2024-02-15', status: 'Compliant', priority: 'High' }
  ],
  regulatory: [
    { id: 5, title: 'FDA Registration', description: 'Food and Drug Administration registration renewal', dueDate: '2024-06-30', status: 'Compliant', priority: 'High' },
    { id: 6, title: 'Labeling Compliance', description: 'Nutritional labeling and ingredient disclosure', dueDate: '2024-03-20', status: 'Pending', priority: 'Medium' },
    { id: 7, title: 'Import Documentation', description: 'Proper documentation for imported Nestlé products', dueDate: '2024-02-29', status: 'In Progress', priority: 'High' }
  ],
  quality: [
    { id: 8, title: 'ISO 22000 Certification', description: 'Food safety management system certification', dueDate: '2024-05-15', status: 'Pending', priority: 'Medium' },
    { id: 9, title: 'Batch Testing Records', description: 'Maintain records of product batch testing', dueDate: '2024-02-10', status: 'Compliant', priority: 'High' },
    { id: 10, title: 'Supplier Verification', description: 'Verification of supplier compliance certificates', dueDate: '2024-04-01', status: 'In Progress', priority: 'Medium' }
  ]
};

const fetchComplianceData = async () => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockComplianceData;
};

const CompliancePage = () => {
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  
  const handleViewDetails = (requirement) => {
    alert(`Viewing details for: ${requirement.title}\n\nDescription: ${requirement.description}\n\nStatus: ${requirement.status}\n\nDue Date: ${requirement.dueDate}`);
  };

  const handleMarkComplete = (requirement) => {
    alert(`Marked as complete: ${requirement.title}`);
  };
  
  const { data: complianceData, isLoading, isError } = useQuery({
    queryKey: ['compliance'],
    queryFn: fetchComplianceData,
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading compliance data</div>;

  const getAllRequirements = () => {
    if (!complianceData) return [];
    return [
      ...complianceData.foodSafety.map(item => ({ ...item, category: 'Food Safety' })),
      ...complianceData.regulatory.map(item => ({ ...item, category: 'Regulatory' })),
      ...complianceData.quality.map(item => ({ ...item, category: 'Quality' }))
    ];
  };

  const filteredRequirements = getAllRequirements().filter(req => {
    const matchesCategory = categoryFilter === 'all' || req.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || req.status === statusFilter;
    return matchesCategory && matchesStatus;
  });

  const getStatusStyle = (status) => {
    switch(status) {
      case 'Compliant': return { bg: '#d4edda', color: '#155724' };
      case 'Pending': return { bg: '#f8d7da', color: '#721c24' };
      case 'In Progress': return { bg: '#cce5ff', color: '#004085' };
      default: return { bg: '#e2e3e5', color: '#383d41' };
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High': return '#e74c3c';
      case 'Medium': return '#f39c12';
      case 'Low': return '#2ecc71';
      default: return '#95a5a6';
    }
  };

  const categories = [
    { key: 'all', label: 'All Categories' },
    { key: 'Food Safety', label: 'Food Safety' },
    { key: 'Regulatory', label: 'Regulatory' },
    { key: 'Quality', label: 'Quality' }
  ];

  return (
    <ComplianceContainer>
      <h1>Compliance Tracking</h1>
      
      <FilterBar>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <label>Category:</label>
          <FilterSelect 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat.key} value={cat.key}>{cat.label}</option>
            ))}
          </FilterSelect>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <label>Status:</label>
          <FilterSelect 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="Compliant">Compliant</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
          </FilterSelect>
        </div>
      </FilterBar>
      
      <ComplianceCard>
        <CardHeader>
          <CardTitle>📋 Compliance Overview</CardTitle>
          <div>
            <StatusBadge style={{backgroundColor: '#d4edda', color: '#155724'}}>
              {filteredRequirements.filter(r => r.status === 'Compliant').length} Compliant
            </StatusBadge>
            <StatusBadge style={{backgroundColor: '#fff3cd', color: '#856404', marginLeft: '10px'}}>
              {filteredRequirements.filter(r => r.status === 'In Progress').length} In Progress
            </StatusBadge>
            <StatusBadge style={{backgroundColor: '#f8d7da', color: '#721c24', marginLeft: '10px'}}>
              {filteredRequirements.filter(r => r.status === 'Pending').length} Pending
            </StatusBadge>
          </div>
        </CardHeader>
        
        <RequirementList>
          {filteredRequirements.map(requirement => {
            const statusStyle = getStatusStyle(requirement.status);
            return (
              <RequirementItem key={requirement.id}>
                <RequirementText>
                  <RequirementTitle>
                    {requirement.title}
                    <span style={{ 
                      color: getPriorityColor(requirement.priority), 
                      fontSize: '12px', 
                      marginLeft: '10px',
                      fontWeight: 'normal'
                    }}>
                      [{requirement.priority}]
                    </span>
                  </RequirementTitle>
                  <RequirementDesc>{requirement.description}</RequirementDesc>
                  <div style={{ marginTop: '5px', fontSize: '12px', color: '#95a5a6' }}>
                    Category: {requirement.category}
                  </div>
                </RequirementText>
                
                <DueDate>{requirement.dueDate}</DueDate>
                
                <StatusBadge style={{backgroundColor: statusStyle.bg, color: statusStyle.color, marginLeft: '15px'}}>
                  {requirement.status}
                </StatusBadge>
                
                <div>
                  <Button 
                    variant="primary" 
                    onClick={() => handleViewDetails(requirement)}
                  >
                    View Details
                  </Button>
                  {requirement.status !== 'Compliant' && (
                    <Button 
                      variant="success"
                      onClick={() => handleMarkComplete(requirement)}
                    >
                      Mark Complete
                    </Button>
                  )}
                </div>
              </RequirementItem>
            );
          })}
        </RequirementList>
      </ComplianceCard>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '20px' }}>
        <ComplianceCard>
          <CardHeader>
            <CardTitle>📊 Compliance Statistics</CardTitle>
          </CardHeader>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', fontWeight: 'bold', color: '#3498db' }}>
              {Math.round((filteredRequirements.filter(r => r.status === 'Compliant').length / filteredRequirements.length) * 100)}%
            </div>
            <div style={{ color: '#7f8c8d' }}>Overall Compliance Rate</div>
          </div>
        </ComplianceCard>
        
        <ComplianceCard>
          <CardHeader>
            <CardTitle>⏰ Upcoming Deadlines</CardTitle>
          </CardHeader>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {getAllRequirements()
              .filter(req => {
                const dueDate = new Date(req.dueDate);
                const today = new Date();
                const diffDays = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
                return diffDays <= 30 && diffDays >= 0;
              })
              .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
              .slice(0, 3)
              .map(req => (
                <li key={req.id} style={{ padding: '10px 0', borderBottom: '1px solid #eee' }}>
                  <div style={{ fontWeight: 'bold' }}>{req.title}</div>
                  <div style={{ fontSize: '14px', color: '#7f8c8d' }}>
                    Due: {req.dueDate} • {req.category}
                  </div>
                </li>
              ))
            }
          </ul>
        </ComplianceCard>
      </div>
    </ComplianceContainer>
  );
};

export default CompliancePage;