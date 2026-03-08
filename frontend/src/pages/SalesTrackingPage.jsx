import React, { useState } from 'react';
import styled from 'styled-components';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import ProductForm from '../components/sales/ProductForm';
import ShopForm from '../components/sales/ShopForm';
import SalesOrderForm from '../components/sales/SalesOrderForm';

const PageContainer = styled.div`
  padding: 20px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 15px;
`;

const Title = styled.h1`
  color: #333;
  font-size: 28px;
  margin: 0;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

const Button = styled.button`
  padding: 10px 18px;
  border: none;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }
`;

const PrimaryButton = styled(Button)`
  background-color: #4CAF50;
  color: white;

  &:hover {
    background-color: #45a049;
  }
`;

const SecondaryButton = styled(Button)`
  background-color: #2196F3;
  color: white;

  &:hover {
    background-color: #1976D2;
  }
`;

const BackButton = styled(Button)`
  background-color: #757575;
  color: white;

  &:hover {
    background-color: #616161;
  }
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-bottom: 30px;
`;

const StatCard = styled.div`
  background: linear-gradient(135deg, ${props => props.gradient});
  color: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  .label {
    font-size: 12px;
    opacity: 0.9;
    margin-bottom: 8px;
  }

  .value {
    font-size: 24px;
    font-weight: 700;
  }

  .subtext {
    font-size: 11px;
    opacity: 0.8;
    margin-top: 8px;
  }
`;

const TabContainer = styled.div`
  margin-bottom: 20px;
`;

const TabButtons = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
  flex-wrap: wrap;
`;

const TabButton = styled.button`
  padding: 10px 16px;
  border: 2px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  transition: all 0.3s;

  ${props => props.active && `
    background: #4CAF50;
    color: white;
    border-color: #4CAF50;
  `}

  &:hover {
    border-color: #4CAF50;
  }
`;

const TableContainer = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;

  th, td {
    padding: 12px 15px;
    text-align: left;
    border-bottom: 1px solid #eee;
    font-size: 13px;
  }

  th {
    background-color: #f8f9fa;
    font-weight: 600;
    color: #333;
  }

  tr:hover {
    background-color: #f5f5f5;
  }

  button {
    padding: 6px 12px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 11px;
    margin-right: 5px;

    &.edit {
      background-color: #2196F3;
      color: white;

      &:hover {
        background-color: #1976D2;
      }
    }

    &.delete {
      background-color: #f44336;
      color: white;

      &:hover {
        background-color: #da190b;
      }
    }
  }
`;

const Badge = styled.span`
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  display: inline-block;

  background-color: ${props => {
    switch (props.status) {
      case 'Delivered':
      case 'Active':
        return '#4CAF50';
      case 'Pending':
      case 'Planning':
        return '#2196F3';
      case 'In Transit':
        return '#FF9800';
      case 'Paid':
        return '#9C27B0';
      case 'Cancelled':
      case 'Suspended':
        return '#f44336';
      default:
        return '#757575';
    }
  }};
  color: white;
`;

const LoadingMessage = styled.div`
  text-align: center;
  padding: 40px;
  color: #666;
`;

const EmptyMessage = styled.div`
  text-align: center;
  padding: 40px;
  color: #999;
`;

const FormWrapper = styled.div`
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
`;

const SalesTrackingPage = () => {
  const [activeTab, setActiveTab] = useState('orders');
  const [showForm, setShowForm] = useState(null);
  const [formType, setFormType] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch data
  const { data: orders = [], isLoading: ordersLoading, refetch: refetchOrders } = useQuery({
    queryKey: ['salesorders'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:5001/api/salesorders');
      return response.data.data || [];
    }
  });

  const { data: products = [], refetch: refetchProducts } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:5000/api/products');
      return response.data.data || [];
    }
  });

  const { data: shops = [], refetch: refetchShops } = useQuery({
    queryKey: ['shops'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:5000/api/shops');
      return response.data.data || [];
    }
  });

  const { data: analytics = {} } = useQuery({
    queryKey: ['analytics'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:5000/api/salesorders/analytics/summary');
      return response.data.data || {};
    }
  });

  // Handlers
  const handleShowForm = (type) => {
    setFormType(type);
    setShowForm(true);
  };

  const handleFormSuccess = () => {
    setSuccessMessage(`${formType} created successfully!`);
    setShowForm(false);
    
    if (formType === 'product') refetchProducts();
    if (formType === 'shop') refetchShops();
    if (formType === 'order') refetchOrders();
    
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleDelete = async (type, id) => {
    if (window.confirm(`Are you sure you want to delete this ${type}?`)) {
      try {
        const endpoint = type === 'order' ? 'salesorders' : type === 'product' ? 'products' : 'shops';
        await axios.delete(`http://localhost:5000/api/${endpoint}/${id}`);
        setSuccessMessage(`${type} deleted successfully!`);
        
        if (type === 'product') refetchProducts();
        if (type === 'shop') refetchShops();
        if (type === 'order') refetchOrders();
        
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (err) {
        console.error(err);
      }
    }
  };

  // If form is showing
  if (showForm) {
    return (
      <PageContainer>
        <Header>
          <Title>{formType === 'product' ? 'Add Product' : formType === 'shop' ? 'Add Shop' : 'Create Sales Order'}</Title>
          <BackButton onClick={() => setShowForm(false)}>← Back</BackButton>
        </Header>
        <FormWrapper>
          {formType === 'product' && (
            <ProductForm onSuccess={handleFormSuccess} onCancel={() => setShowForm(false)} />
          )}
          {formType === 'shop' && (
            <ShopForm onSuccess={handleFormSuccess} onCancel={() => setShowForm(false)} />
          )}
          {formType === 'order' && (
            <SalesOrderForm onSuccess={handleFormSuccess} onCancel={() => setShowForm(false)} />
          )}
        </FormWrapper>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Header>
        <Title>Sales & Delivery Tracking</Title>
        <ButtonGroup>
          <PrimaryButton onClick={() => handleShowForm('order')}>
            + Create Sales Order
          </PrimaryButton>
          <SecondaryButton onClick={() => handleShowForm('shop')}>
            + Add Shop
          </SecondaryButton>
          <SecondaryButton onClick={() => handleShowForm('product')}>
            + Add Product
          </SecondaryButton>
        </ButtonGroup>
      </Header>

      {successMessage && (
        <div style={{
          background: '#e8f5e9',
          color: '#2e7d32',
          padding: '12px',
          borderRadius: '4px',
          marginBottom: '20px',
          borderLeft: '4px solid #2e7d32'
        }}>
          {successMessage}
        </div>
      )}

      {/* Analytics Dashboard */}
      <DashboardGrid>
        <StatCard gradient="#667eea 0%, #764ba2 100%">
          <div className="label">Total Orders</div>
          <div className="value">{analytics.totalOrders || 0}</div>
        </StatCard>
        <StatCard gradient="#f093fb 0%, #f5576c 100%">
          <div className="label">Total Revenue</div>
          <div className="value">${(analytics.totalRevenue || 0).toLocaleString()}</div>
        </StatCard>
        <StatCard gradient="#4facfe 0%, #00f2fe 100%">
          <div className="label">Pending Orders</div>
          <div className="value">{analytics.pendingOrders || 0}</div>
        </StatCard>
        <StatCard gradient="#43e97b 0%, #38f9d7 100%">
          <div className="label">Delivered Orders</div>
          <div className="value">{analytics.deliveredOrders || 0}</div>
        </StatCard>
      </DashboardGrid>

      {/* Tabs */}
      <TabContainer>
        <TabButtons>
          <TabButton active={activeTab === 'orders'} onClick={() => setActiveTab('orders')}>
            Sales Orders ({orders.length})
          </TabButton>
          <TabButton active={activeTab === 'products'} onClick={() => setActiveTab('products')}>
            Products ({products.length})
          </TabButton>
          <TabButton active={activeTab === 'shops'} onClick={() => setActiveTab('shops')}>
            Shops ({shops.length})
          </TabButton>
        </TabButtons>
      </TabContainer>

      {/* Content */}
      <TableContainer>
        {ordersLoading ? (
          <LoadingMessage>Loading...</LoadingMessage>
        ) : activeTab === 'orders' ? (
          orders.length === 0 ? (
            <EmptyMessage>No sales orders yet. Create one to get started!</EmptyMessage>
          ) : (
            <StyledTable>
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Shop</th>
                  <th>Agent</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th>Order Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order._id}>
                    <td><strong>{order.orderNumber}</strong></td>
                    <td>{order.shopName}</td>
                    <td>{order.agent}</td>
                    <td>${order.totalAmount.toLocaleString()}</td>
                    <td><Badge status={order.orderStatus}>{order.orderStatus}</Badge></td>
                    <td><Badge status={order.paymentStatus}>{order.paymentStatus}</Badge></td>
                    <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                    <td>
                      <button className="edit">View</button>
                      <button className="delete" onClick={() => handleDelete('order', order._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </StyledTable>
          )
        ) : activeTab === 'products' ? (
          products.length === 0 ? (
            <EmptyMessage>No products added yet.</EmptyMessage>
          ) : (
            <StyledTable>
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>SKU</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product._id}>
                    <td><strong>{product.productName}</strong></td>
                    <td>{product.productSKU}</td>
                    <td>{product.category}</td>
                    <td>${product.unitPrice.toLocaleString()}</td>
                    <td><Badge status={product.status}>{product.status}</Badge></td>
                    <td>
                      <button className="edit">Edit</button>
                      <button className="delete" onClick={() => handleDelete('product', product._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </StyledTable>
          )
        ) : (
          shops.length === 0 ? (
            <EmptyMessage>No shops added yet.</EmptyMessage>
          ) : (
            <StyledTable>
              <thead>
                <tr>
                  <th>Shop Name</th>
                  <th>Code</th>
                  <th>City</th>
                  <th>Owner</th>
                  <th>Agent</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {shops.map(shop => (
                  <tr key={shop._id}>
                    <td><strong>{shop.shopName}</strong></td>
                    <td>{shop.shopCode}</td>
                    <td>{shop.city}</td>
                    <td>{shop.ownerName}</td>
                    <td>{shop.assignedAgent || 'Unassigned'}</td>
                    <td><Badge status={shop.status}>{shop.status}</Badge></td>
                    <td>
                      <button className="edit">Edit</button>
                      <button className="delete" onClick={() => handleDelete('shop', shop._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </StyledTable>
          )
        )}
      </TableContainer>
    </PageContainer>
  );
};

export default SalesTrackingPage;
