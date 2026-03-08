import React, { useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';

const FormContainer = styled.div`
  background: white;
  padding: 25px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  max-width: 700px;
`;

const FormTitle = styled.h3`
  color: #333;
  margin-bottom: 20px;
  font-size: 18px;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FullWidth = styled.div`
  grid-column: 1 / -1;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  margin-bottom: 6px;
  font-weight: 600;
  color: #333;
  font-size: 13px;

  &::after {
    content: ${props => (props.required ? '"*"' : '""')};
    color: red;
    margin-left: 4px;
  }
`;

const Input = styled.input`
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 13px;

  &:focus {
    outline: none;
    border-color: #4CAF50;
    box-shadow: 0 0 5px rgba(76, 175, 80, 0.2);
  }
`;

const Select = styled.select`
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 13px;

  &:focus {
    outline: none;
    border-color: #4CAF50;
  }
`;

const TextArea = styled.textarea`
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 13px;
  resize: vertical;
  min-height: 80px;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: #4CAF50;
  }
`;

const Button = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const SubmitButton = styled(Button)`
  background-color: #4CAF50;
  color: white;

  &:hover {
    background-color: #45a049;
  }
`;

const CancelButton = styled(Button)`
  background-color: #757575;
  color: white;

  &:hover {
    background-color: #616161;
  }
`;

const ErrorMessage = styled.div`
  background-color: #ffebee;
  color: #c62828;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 15px;
  font-size: 12px;
`;

const ImagePreview = styled.div`
  width: 100%;
  max-width: 200px;
  margin-top: 10px;
  border: 2px dashed #4CAF50;
  border-radius: 4px;
  padding: 10px;
  text-align: center;
  background-color: #f9f9f9;

  img {
    width: 100%;
    height: auto;
    border-radius: 4px;
  }

  p {
    margin: 5px 0;
    font-size: 12px;
    color: #666;
  }
`;

const FileInput = styled.input`
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 13px;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #4CAF50;
  }
`;

const ProductForm = ({ onSuccess, onCancel, isLoading: parentLoading }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [formData, setFormData] = useState({
    productName: '',
    productSKU: '',
    category: 'Beverages',
    description: '',
    unitPrice: '',
    currency: 'USD',
    packSize: '',
    unitOfMeasure: 'Box',
    minStockLevel: '10',
    status: 'Active',
    image: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size must be less than 5MB');
        return;
      }

      setFormData(prev => ({
        ...prev,
        image: file
      }));

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      setError('');
    }
  };

  const removeImage = () => {
    setFormData(prev => ({
      ...prev,
      image: null
    }));
    setImagePreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.productName || !formData.productSKU || !formData.unitPrice) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      
      // Create FormData for multipart/form-data
      const payload = new FormData();
      payload.append('productName', formData.productName);
      payload.append('productSKU', formData.productSKU);
      payload.append('category', formData.category);
      payload.append('description', formData.description);
      payload.append('unitPrice', parseFloat(formData.unitPrice) || 0);
      payload.append('currency', formData.currency);
      payload.append('packSize', formData.packSize || 'N/A');
      payload.append('unitOfMeasure', formData.unitOfMeasure);
      payload.append('minStockLevel', parseInt(formData.minStockLevel, 10) || 0);
      payload.append('status', formData.status);
      
      // Add image if provided
      if (formData.image) {
        payload.append('image', formData.image);
      }

      const response = await axios.post('http://localhost:5001/api/products', payload, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.data.success) {
        setFormData({
          productName: '',
          productSKU: '',
          category: 'Beverages',
          description: '',
          unitPrice: '',
          currency: 'USD',
          packSize: '',
          unitOfMeasure: 'Box',
          minStockLevel: '10',
          status: 'Active',
          image: null
        });
        setImagePreview(null);
        if (onSuccess) onSuccess();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormContainer>
      <FormTitle>Add New Product</FormTitle>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      
      <form onSubmit={handleSubmit}>
        <FormGrid>
          <FormGroup>
            <Label required>Product Name</Label>
            <Input
              type="text"
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              placeholder="e.g., Nescafé Coffee"
              disabled={loading || parentLoading}
            />
          </FormGroup>

          <FormGroup>
            <Label required>Product SKU</Label>
            <Input
              type="text"
              name="productSKU"
              value={formData.productSKU}
              onChange={handleChange}
              placeholder="e.g., NESF001"
              disabled={loading || parentLoading}
            />
          </FormGroup>

          <FormGroup>
            <Label required>Category</Label>
            <Select
              name="category"
              value={formData.category}
              onChange={handleChange}
              disabled={loading || parentLoading}
            >
              <option>Beverages</option>
              <option>Confectionery</option>
              <option>Dairy</option>
              <option>Culinary</option>
              <option>Nutrition</option>
              <option>Other</option>
            </Select>
          </FormGroup>

          <FormGroup>
            <Label required>Unit Price</Label>
            <Input
              type="number"
              name="unitPrice"
              value={formData.unitPrice}
              onChange={handleChange}
              placeholder="0.00"
              min="0"
              step="0.01"
              disabled={loading || parentLoading}
            />
          </FormGroup>

          <FormGroup>
            <Label>Pack Size</Label>
            <Input
              type="text"
              name="packSize"
              value={formData.packSize}
              onChange={handleChange}
              placeholder="e.g., 500g, 1L"
              disabled={loading || parentLoading}
            />
          </FormGroup>

          <FormGroup>
            <Label>Unit of Measure</Label>
            <Select
              name="unitOfMeasure"
              value={formData.unitOfMeasure}
              onChange={handleChange}
              disabled={loading || parentLoading}
            >
              <option>Piece</option>
              <option>Box</option>
              <option>Case</option>
              <option>kg</option>
              <option>Liter</option>
              <option>Pack</option>
            </Select>
          </FormGroup>

          <FormGroup>
            <Label>Min Stock Level</Label>
            <Input
              type="number"
              name="minStockLevel"
              value={formData.minStockLevel}
              onChange={handleChange}
              min="0"
              disabled={loading || parentLoading}
            />
          </FormGroup>

          <FormGroup>
            <Label>Status</Label>
            <Select
              name="status"
              value={formData.status}
              onChange={handleChange}
              disabled={loading || parentLoading}
            >
              <option>Active</option>
              <option>Inactive</option>
              <option>Discontinued</option>
            </Select>
          </FormGroup>

          <FullWidth>
            <FormGroup>
              <Label>Product Image</Label>
              <FileInput
                type="file"
                name="image"
                accept="image/*"
                onChange={handleImageChange}
                disabled={loading || parentLoading}
              />
              {imagePreview && (
                <ImagePreview>
                  <img src={imagePreview} alt="Product preview" />
                  <button 
                    type="button" 
                    onClick={removeImage}
                    style={{
                      background: '#ff6b6b',
                      color: 'white',
                      border: 'none',
                      padding: '5px 10px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      marginTop: '8px',
                      fontSize: '12px'
                    }}
                  >
                    Remove Image
                  </button>
                </ImagePreview>
              )}
            </FormGroup>
          </FullWidth>

          <FullWidth>
            <FormGroup>
              <Label>Description</Label>
              <TextArea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Product description"
                disabled={loading || parentLoading}
              />
            </FormGroup>
          </FullWidth>
        </FormGrid>

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <SubmitButton type="submit" disabled={loading || parentLoading}>
            {loading ? 'Adding...' : 'Add Product'}
          </SubmitButton>
          <CancelButton type="button" onClick={onCancel} disabled={loading || parentLoading}>
            Cancel
          </CancelButton>
        </div>
      </form>
    </FormContainer>
  );
};

export default ProductForm;
