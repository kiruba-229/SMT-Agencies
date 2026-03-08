import React, { useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import ProductEditForm from '../components/sales/ProductEditForm';

const ProductsContainer = styled.div`
  padding: 20px;
`;

const ProductCard = styled.div`
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  margin-bottom: 20px;
  border-left: 4px solid #1a365d;
  transition: transform 0.2s, box-shadow 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(0,0,0,0.15);
  }
`;

const ProductImage = styled.div`
  width: 80px;
  height: 80px;
  background-color: #f8f9fa;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 15px;
  overflow: hidden;
  border: 1px solid #e9ecef;
  
  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
`;

const ProductDetails = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 15px;
`;

const ProductHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
`;

const ProductTitle = styled.h2`
  margin: 0;
  color: #2c3e50;
`;

const ProductDescription = styled.p`
  color: #7f8c8d;
  line-height: 1.6;
`;

const Button = styled.button`
  background-color: ${props => props.variant === 'primary' ? '#3498db' : props.variant === 'danger' ? '#e74c3c' : '#95a5a6'};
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

const Form = styled.form`
  background: #f8f9fa;
  padding: 15px;
  border-radius: 8px;
  margin-top: 15px;
`;

const FormGroup = styled.div`
  margin-bottom: 15px;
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

const TextArea = styled.textarea`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
  min-height: 100px;
`;

const ProductsPage = () => {
  const [productsLocal, setProductsLocal] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    stock: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const { data: products = [], isLoading, refetch } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:5001/api/products');
      return res.data.data || res.data || [];
    }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        productName: formData.name,
        description: formData.description,
        category: formData.category || 'Other',
        unitPrice: parseFloat(formData.price) || 0,
        packSize: formData.weight || 'Varies',
        unitOfMeasure: 'Piece'
      };
      await axios.post('http://localhost:5001/api/products', payload);
      setFormData({ name: '', description: '', category: '', price: '', stock: '', origin: '', weight: '', distributor: '' });
      setShowForm(false);
      refetch();
    } catch (err) {
      console.error('Failed to create product', err);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/api/products/${id}`);
      refetch();
    } catch (err) {
      console.error('Failed to delete product', err);
    }
  };

  return (
    <ProductsContainer>
      <h1>Nestlé Product Catalog</h1>
      
      <Button variant="primary" onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Add New Product'}
      </Button>
      
      {showForm && (
        <Form onSubmit={handleSubmit}>
          <h3>Add New Product</h3>
          <FormGroup>
            <Label htmlFor="name">Product Name</Label>
            <Input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </FormGroup>
          
          <FormGroup>
            <Label htmlFor="description">Description</Label>
            <TextArea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
            />
          </FormGroup>
          
          <FormGroup>
            <Label htmlFor="category">Category</Label>
            <Input
              type="text"
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              required
            />
          </FormGroup>
          
          <FormGroup>
            <Label htmlFor="price">Price ($)</Label>
            <Input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              required
              step="0.01"
            />
          </FormGroup>
          
          <FormGroup>
            <Label htmlFor="stock">Stock Quantity</Label>
            <Input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleInputChange}
              required
            />
          </FormGroup>
          
          <FormGroup>
            <Label htmlFor="origin">Origin Country</Label>
            <Input
              type="text"
              id="origin"
              name="origin"
              value={formData.origin}
              onChange={handleInputChange}
            />
          </FormGroup>
          
          <FormGroup>
            <Label htmlFor="weight">Weight/Volume</Label>
            <Input
              type="text"
              id="weight"
              name="weight"
              value={formData.weight}
              onChange={handleInputChange}
            />
          </FormGroup>
          
          <FormGroup>
            <Label htmlFor="distributor">Distributor</Label>
            <Input
              type="text"
              id="distributor"
              name="distributor"
              value={formData.distributor}
              onChange={handleInputChange}
            />
          </FormGroup>
          
          <Button type="submit" variant="primary">Save Product</Button>
        </Form>
      )}
      
      {isLoading ? (
        <div>Loading products...</div>
      ) : (
        products.map(product => (
          <ProductCard key={product._id || product.id}>
            <ProductHeader>
              <ProductTitle>{product.productName || product.name}</ProductTitle>
              <div>
                <Button variant="primary" onClick={() => setEditingProduct(product)}>Edit</Button>
                <Button variant="danger" onClick={() => deleteProduct(product._id || product.id)}>Delete</Button>
              </div>
            </ProductHeader>

            <ProductImage>
              {product.image ? (
                <img 
                  src={`http://localhost:5001${product.image}`} 
                  alt={product.productName || product.name}
                  onError={(e) => {e.target.src='data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="80" height="80"%3E%3Crect fill="%23f0f0f0" width="80" height="80"/%3E%3Ctext x="50" y="50" font-size="12" fill="%23999" text-anchor="middle" dominant-baseline="middle"%3ENo Image%3C/text%3E%3C/svg%3E';}}
                />
              ) : (
                <div style={{fontSize: '12px', color: '#999', textAlign: 'center'}}>
                  No Image
                </div>
              )}
            </ProductImage>

            <ProductDescription>{product.description}</ProductDescription>

            <ProductDetails>
              <div>
                <strong>Category:</strong> {product.category || ''}<br/>
                <strong>SKU:</strong> {product.productSKU || product.sku || ''}<br/>
              </div>
              <div>
                <strong>Price:</strong> ${((product.unitPrice || product.price) || 0).toFixed ? ((product.unitPrice || product.price).toFixed(2)) : (product.unitPrice || product.price)}<br/>
                <strong>Weight:</strong> {product.packSize || product.weight || ''}<br/>
              </div>
              <div>
                <strong>Stock:</strong> {product.stock || 'N/A'}
              </div>
            </ProductDetails>
          </ProductCard>
        ))
      )}
      
      {editingProduct && (
        <ProductEditForm
          product={editingProduct}
          onSuccess={() => {
            setEditingProduct(null);
            refetch();
          }}
          onCancel={() => setEditingProduct(null)}
        />
      )}
    </ProductsContainer>
  );
};

export default ProductsPage;