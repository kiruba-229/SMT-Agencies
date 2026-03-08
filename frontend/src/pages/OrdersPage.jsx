import React, { useState } from 'react';
import styled from 'styled-components';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const OrdersContainer = styled.div`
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

const StatusBadge = styled.span`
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

const Select = styled.select`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
`;

const fetchOrdersData = async () => {
  const res = await axios.get('http://localhost:5001/api/salesorders');
  return res.data.data || res.data || [];
};

const OrdersPage = () => {
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    agentName: '',
    productName: '',
    quantity: '',
    deliveryAddress: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        agent: formData.agentName,
        products: [{ productName: formData.productName, quantity: parseInt(formData.quantity || 1) }],
        deliveryAddress: formData.deliveryAddress,
        subtotal: 0,
        totalAmount: 0
      };
      await axios.post('http://localhost:5001/api/salesorders', payload);
      setFormData({ agentName: '', productName: '', quantity: '', deliveryAddress: '' });
      setShowForm(false);
      // trigger refetch via query client by reloading page data - quick approach
      if (typeof window !== 'undefined') window.location.reload();
    } catch (err) {
      console.error('Failed to create order', err);
    }
  };

  const { data: ordersData = [], isLoading, isError } = useQuery({
    queryKey: ['orders', filter, statusFilter],
    queryFn: fetchOrdersData,
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading orders data</div>;

  const filteredData = ordersData?.filter(order => {
    const matchesFilter = order.agentName.toLowerCase().includes(filter.toLowerCase()) ||
                          order.productName.toLowerCase().includes(filter.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesFilter && matchesStatus;
  }) || [];

  const getStatusStyle = (status) => {
    switch(status.toLowerCase()) {
      case 'delivered': return { bg: '#d4edda', color: '#155724' };
      case 'shipped': return { bg: '#cce5ff', color: '#004085' };
      case 'processing': return { bg: '#fff3cd', color: '#856404' };
      case 'pending': return { bg: '#f8d7da', color: '#721c24' };
      default: return { bg: '#e2e3e5', color: '#383d41' };
    }
  };

  return (
    <OrdersContainer>
      <h1>Order Management</h1>
      
      <Button variant="primary" onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Create New Order'}
      </Button>
      
      {showForm && (
        <Form onSubmit={handleSubmit}>
          <h3>Create New Order</h3>
          <FormGroup>
            <FormItem>
              <Label htmlFor="agentName">Agent Name</Label>
              <Input
                type="text"
                id="agentName"
                name="agentName"
                value={formData.agentName}
                onChange={handleInputChange}
                required
              />
            </FormItem>
            
            <FormItem>
              <Label htmlFor="productName">Product</Label>
              <Select
                id="productName"
                name="productName"
                value={formData.productName}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Product</option>
                <option value="Nescafé Gold">Nescafé Gold</option>
                <option value="Maggi Noodles">Maggi Noodles</option>
                <option value="KitKat Chocolate">KitKat Chocolate</option>
                <option value="Nestlé Pure Life Water">Nestlé Pure Life Water</option>
                <option value="Quality Street">Quality Street</option>
              </Select>
            </FormItem>
          </FormGroup>
          
          <FormGroup>
            <FormItem>
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                required
                min="1"
              />
            </FormItem>
            
            <FormItem>
              <Label htmlFor="deliveryAddress">Delivery Address</Label>
              <Input
                type="text"
                id="deliveryAddress"
                name="deliveryAddress"
                value={formData.deliveryAddress}
                onChange={handleInputChange}
                required
              />
            </FormItem>
          </FormGroup>
          
          <Button type="submit" variant="success">Place Order</Button>
        </Form>
      )}
      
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
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
          </FilterSelect>
        </div>
      </Filters>
      
      <TableContainer>
        <StyledTable>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Agent</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Amount ($)</th>
              <th>Order Date</th>
              <th>Delivery Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map(order => {
              const statusStyle = getStatusStyle(order.status);
              return (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.agentName}</td>
                  <td>{order.productName}</td>
                  <td>{order.quantity}</td>
                  <td>${order.totalAmount.toFixed(2)}</td>
                  <td>{order.orderDate}</td>
                  <td>{order.deliveryDate || 'Pending'}</td>
                  <td>
                    <StatusBadge style={{backgroundColor: statusStyle.bg, color: statusStyle.color}}>
                      {order.status}
                    </StatusBadge>
                  </td>
                  <td>
                    <Button variant="primary">View</Button>
                    {order.status === 'Pending' && (
                      <Button variant="success">Process</Button>
                    )}
                    {order.status === 'Processing' && (
                      <Button variant="warning">Ship</Button>
                    )}
                    <Button variant="danger">Cancel</Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </StyledTable>
      </TableContainer>
    </OrdersContainer>
  );
};

export default OrdersPage;