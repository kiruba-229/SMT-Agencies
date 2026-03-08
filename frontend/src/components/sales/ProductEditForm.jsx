import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const Modal = styled.div`
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.2);
  max-width: 600px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
`;

const FormContainer = styled.div`
  background: white;
  border-radius: 8px;
`;

const FormTitle = styled.h3`
  color: #333;
  margin-bottom: 20px;
  font-size: 18px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
`;

const Label = styled.label`
  margin-bottom: 6px;
  font-weight: 600;
  color: #333;
  font-size: 13px;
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

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 20px;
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
  flex: 1;

  &:hover {
    background-color: #45a049;
  }
`;

const CancelButton = styled(Button)`
  background-color: #757575;
  color: white;
  flex: 1;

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

const SuccessMessage = styled.div`
  background-color: #e8f5e9;
  color: #2e7d32;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 15px;
  font-size: 12px;
`;

const RemoveButton = styled.button`
  background: #ff6b6b;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 8px;
  font-size: 12px;

  &:hover {
    background: #ff5252;
  }
`;

const ProductEditForm = ({ product, onSuccess, onCancel, isLoading: parentLoading }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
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

  useEffect(() => {
    if (product) {
      setFormData({
        productName: product.productName || '',
        productSKU: product.productSKU || '',
        category: product.category || 'Beverages',
        description: product.description || '',
        unitPrice: product.unitPrice || '',
        currency: product.currency || 'USD',
        packSize: product.packSize || '',
        unitOfMeasure: product.unitOfMeasure || 'Box',
        minStockLevel: product.minStockLevel || '10',
        status: product.status || 'Active',
        image: null
      });

      // Show existing image if available
      if (product.image) {
        setImagePreview(`http://localhost:5001${product.image}`);
      }
    }
  }, [product]);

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
    setSuccess('');

    if (!formData.productName || !formData.productSKU || !formData.unitPrice) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);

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

      // Add image if a new one was selected
      if (formData.image) {
        payload.append('image', formData.image);
      }

      const response = await axios.put(
        `http://localhost:5001/api/products/${product._id}`,
        payload,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      if (response.data.success) {
        setSuccess('Product updated successfully!');
        setTimeout(() => {
          if (onSuccess) onSuccess();
        }, 1000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Overlay>
      <Modal>
        <FormContainer>
          <FormTitle>Edit Product</FormTitle>
          {error && <ErrorMessage>{error}</ErrorMessage>}
          {success && <SuccessMessage>{success}</SuccessMessage>}

          <form onSubmit={handleSubmit}>
            <FormGroup>
              <Label>Product Name *</Label>
              <Input
                type="text"
                name="productName"
                value={formData.productName}
                onChange={handleChange}
                disabled={loading || parentLoading}
              />
            </FormGroup>

            <FormGroup>
              <Label>Product SKU *</Label>
              <Input
                type="text"
                name="productSKU"
                value={formData.productSKU}
                onChange={handleChange}
                disabled={loading || parentLoading}
              />
            </FormGroup>

            <FormGroup>
              <Label>Category</Label>
              <Input
                as="select"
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
              </Input>
            </FormGroup>

            <FormGroup>
              <Label>Unit Price *</Label>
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
              <Label>Description</Label>
              <Input
                as="textarea"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Product description"
                disabled={loading || parentLoading}
                style={{ minHeight: '80px' }}
              />
            </FormGroup>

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
                  <RemoveButton type="button" onClick={removeImage}>
                    Remove Image
                  </RemoveButton>
                </ImagePreview>
              )}
            </FormGroup>

            <ButtonGroup>
              <SubmitButton type="submit" disabled={loading || parentLoading}>
                {loading ? 'Updating...' : 'Update Product'}
              </SubmitButton>
              <CancelButton type="button" onClick={onCancel} disabled={loading || parentLoading}>
                Cancel
              </CancelButton>
            </ButtonGroup>
          </form>
        </FormContainer>
      </Modal>
    </Overlay>
  );
};

export default ProductEditForm;
