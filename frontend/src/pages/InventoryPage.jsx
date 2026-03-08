import React, { useState } from 'react';
import styled from 'styled-components';
import { useQuery } from '@tanstack/react-query';

const InventoryContainer = styled.div`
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

const StatusIndicator = styled.span`
  padding: 4px 8px;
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
  
  &:hover {
    opacity: 0.9;
  }
`;

const Form = styled.form`
  background: #f8f9fa;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 15px;
`;

const FormItem = styled.div`
  flex: 1;
  min-width: 200px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
`;

const Input = styled.input`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
`;

// Mock data for inventory
const mockInventoryData = [
  { id: 1, productName: 'Nescafé Gold', category: 'Beverages', currentStock: 150, reorderLevel: 50, supplier: 'Nestlé Distribution', lastUpdated: '2024-01-20', status: 'In Stock' },
  { id: 2, productName: 'Maggi Noodles', category: 'Convenience Foods', currentStock: 25, reorderLevel: 100, supplier: 'Nestlé Manufacturing', lastUpdated: '2024-01-19', status: 'Low Stock' },
  { id: 3, productName: 'KitKat Chocolate', category: 'Snacks', currentStock: 300, reorderLevel: 75, supplier: 'Nestlé Confectionery', lastUpdated: '2024-01-21', status: 'In Stock' },
  { id: 4, productName: 'Nestlé Pure Life Water', category: 'Beverages', currentStock: 0, reorderLevel: 200, supplier: 'Nestlé Waters', lastUpdated: '2024-01-18', status: 'Out of Stock' },
  { id: 5, productName: 'Quality Street', category: 'Confectionery', currentStock: 75, reorderLevel: 40, supplier: 'Nestlé UK', lastUpdated: '2024-01-20', status: 'In Stock' },
];

const fetchInventoryData = async () => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockInventoryData;
};

const InventoryPage = () => {
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    productName: '',
    category: '',
    currentStock: '',
    reorderLevel: '',
    supplier: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would submit to an API
    console.log('Updating inventory:', formData);
    setFormData({ productName: '', category: '', currentStock: '', reorderLevel: '', supplier: '' });
    setShowForm(false);
  };

  const { data: inventoryData, isLoading, isError } = useQuery({
    queryKey: ['inventory', filter, statusFilter],
    queryFn: fetchInventoryData,
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading inventory data</div>;

  const filteredData = inventoryData?.filter(item => {
    const matchesFilter = item.productName.toLowerCase().includes(filter.toLowerCase()) ||
                          item.category.toLowerCase().includes(filter.toLowerCase()) ||
                          item.supplier.toLowerCase().includes(filter.toLowerCase());
    const matchesStatus = statusFilter === 'all' || item.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesFilter && matchesStatus;
  }) || [];

  const getStatusColor = (status) => {
    switch(status.toLowerCase()) {
      case 'in stock': return { bg: '#d4edda', color: '#155724' };
      case 'low stock': return { bg: '#fff3cd', color: '#856404' };
      case 'out of stock': return { bg: '#f8d7da', color: '#721c24' };
      default: return { bg: '#e2e3e5', color: '#383d41' };
    }
  };

  return (
    <InventoryContainer>
      <h1>Inventory Management</h1>
      
      <Button variant="primary" onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Update Stock'}
      </Button>
      
      {showForm && (
        <Form onSubmit={handleSubmit}>
          <h3>Update Stock Level</h3>
          <FormGroup>
            <FormItem>
              <Label htmlFor="productName">Product Name</Label>
              <Input
                type="text"
                id="productName"
                name="productName"
                value={formData.productName}
                onChange={handleInputChange}
                required
              />
            </FormItem>
            
            <FormItem>
              <Label htmlFor="category">Category</Label>
              <Input
                type="text"
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              />
            </FormItem>
          </FormGroup>
          
          <FormGroup>
            <FormItem>
              <Label htmlFor="currentStock">Current Stock</Label>
              <Input
                type="number"
                id="currentStock"
                name="currentStock"
                value={formData.currentStock}
                onChange={handleInputChange}
                required
              />
            </FormItem>
            
            <FormItem>
              <Label htmlFor="reorderLevel">Reorder Level</Label>
              <Input
                type="number"
                id="reorderLevel"
                name="reorderLevel"
                value={formData.reorderLevel}
                onChange={handleInputChange}
                required
              />
            </FormItem>
          </FormGroup>
          
          <FormGroup>
            <FormItem>
              <Label htmlFor="supplier">Supplier</Label>
              <Input
                type="text"
                id="supplier"
                name="supplier"
                value={formData.supplier}
                onChange={handleInputChange}
                required
              />
            </FormItem>
          </FormGroup>
          
          <Button type="submit" variant="success">Update Inventory</Button>
        </Form>
      )}
      
      <Filters>
        <div>
          <label>Search: </label>
          <FilterInput 
            type="text" 
            placeholder="Search products, categories, or suppliers..." 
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
            <option value="in stock">In Stock</option>
            <option value="low stock">Low Stock</option>
            <option value="out of stock">Out of Stock</option>
          </FilterSelect>
        </div>
      </Filters>
      
      <TableContainer>
        <StyledTable>
          <thead>
            <tr>
              <th>ID</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Current Stock</th>
              <th>Reorder Level</th>
              <th>Supplier</th>
              <th>Last Updated</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map(item => {
              const statusStyle = getStatusColor(item.status);
              return (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.productName}</td>
                  <td>{item.category}</td>
                  <td>{item.currentStock}</td>
                  <td>{item.reorderLevel}</td>
                  <td>{item.supplier}</td>
                  <td>{item.lastUpdated}</td>
                  <td>
                    <StatusIndicator style={{backgroundColor: statusStyle.bg, color: statusStyle.color}}>
                      {item.status}
                    </StatusIndicator>
                  </td>
                  <td>
                    <Button variant="primary">Edit</Button>
                    <Button variant="warning">Reorder</Button>
                    {item.status === 'Low Stock' && (
                      <Button variant="danger">Urgent Order</Button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </StyledTable>
      </TableContainer>
    </InventoryContainer>
  );
};

export default InventoryPage;