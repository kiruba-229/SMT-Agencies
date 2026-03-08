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

const ShopForm = ({ onSuccess, onCancel, isLoading: parentLoading }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    shopName: '',
    shopCode: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'UAE',
    ownerName: '',
    contactNumber: '',
    email: '',
    shopType: 'Retail',
    assignedAgent: '',
    creditLimit: '0',
    paymentTerms: 'Cash',
    status: 'Active',
    notes: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.shopName || !formData.shopCode || !formData.ownerName || !formData.contactNumber || !formData.address || !formData.city) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      const payload = {
        shopName: formData.shopName,
        shopCode: formData.shopCode,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
        country: formData.country,
        ownerName: formData.ownerName,
        contactNumber: formData.contactNumber,
        email: formData.email,
        shopType: formData.shopType,
        assignedAgent: formData.assignedAgent,
        creditLimit: parseFloat(formData.creditLimit) || 0,
        paymentTerms: formData.paymentTerms,
        status: formData.status,
        notes: formData.notes
      };

      const response = await axios.post('http://localhost:5001/api/shops', payload);
      if (response.data.success) {
        setFormData({
          shopName: '',
          shopCode: '',
          address: '',
          city: '',
          state: '',
          zipCode: '',
          country: 'UAE',
          ownerName: '',
          contactNumber: '',
          email: '',
          shopType: 'Retail',
          assignedAgent: '',
          creditLimit: '0',
          paymentTerms: 'Cash',
          status: 'Active',
          notes: ''
        });
        if (onSuccess) onSuccess();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create shop');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormContainer>
      <FormTitle>Add New Shop</FormTitle>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      
      <form onSubmit={handleSubmit}>
        <FormGrid>
          <FormGroup>
            <Label required>Shop Name</Label>
            <Input
              type="text"
              name="shopName"
              value={formData.shopName}
              onChange={handleChange}
              placeholder="e.g., Al-Zahra Mart"
              disabled={loading || parentLoading}
            />
          </FormGroup>

          <FormGroup>
            <Label required>Shop Code</Label>
            <Input
              type="text"
              name="shopCode"
              value={formData.shopCode}
              onChange={handleChange}
              placeholder="e.g., SH001"
              disabled={loading || parentLoading}
            />
          </FormGroup>

          <FormGroup>
            <Label required>Owner Name</Label>
            <Input
              type="text"
              name="ownerName"
              value={formData.ownerName}
              onChange={handleChange}
              placeholder="Owner name"
              disabled={loading || parentLoading}
            />
          </FormGroup>

          <FormGroup>
            <Label required>Contact Number</Label>
            <Input
              type="tel"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              placeholder="+971-XX-XXX-XXXX"
              disabled={loading || parentLoading}
            />
          </FormGroup>

          <FormGroup>
            <Label>Email</Label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="email@example.com"
              disabled={loading || parentLoading}
            />
          </FormGroup>

          <FormGroup>
            <Label>Shop Type</Label>
            <Select
              name="shopType"
              value={formData.shopType}
              onChange={handleChange}
              disabled={loading || parentLoading}
            >
              <option>Retail</option>
              <option>Wholesale</option>
              <option>Supermarket</option>
              <option>Convenience Store</option>
              <option>Other</option>
            </Select>
          </FormGroup>

          <FullWidth>
            <FormGroup>
              <Label>Address</Label>
              <Input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Shop address"
                disabled={loading || parentLoading}
              />
            </FormGroup>
          </FullWidth>

          <FormGroup>
            <Label>City</Label>
            <Input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="City"
              disabled={loading || parentLoading}
            />
          </FormGroup>

          <FormGroup>
            <Label>State</Label>
            <Input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="State/Emirate"
              disabled={loading || parentLoading}
            />
          </FormGroup>

          <FormGroup>
            <Label>Zip Code</Label>
            <Input
              type="text"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleChange}
              placeholder="Zip code"
              disabled={loading || parentLoading}
            />
          </FormGroup>

          <FormGroup>
            <Label>Assigned Agent</Label>
            <Input
              type="text"
              name="assignedAgent"
              value={formData.assignedAgent}
              onChange={handleChange}
              placeholder="Agent name"
              disabled={loading || parentLoading}
            />
          </FormGroup>

          <FormGroup>
            <Label>Credit Limit</Label>
            <Input
              type="number"
              name="creditLimit"
              value={formData.creditLimit}
              onChange={handleChange}
              min="0"
              step="100"
              disabled={loading || parentLoading}
            />
          </FormGroup>

          <FormGroup>
            <Label>Payment Terms</Label>
            <Select
              name="paymentTerms"
              value={formData.paymentTerms}
              onChange={handleChange}
              disabled={loading || parentLoading}
            >
              <option>Cash</option>
              <option>Credit - 7 days</option>
              <option>Credit - 15 days</option>
              <option>Credit - 30 days</option>
            </Select>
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
              <option>Suspended</option>
            </Select>
          </FormGroup>

          <FullWidth>
            <FormGroup>
              <Label>Notes</Label>
              <TextArea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Additional notes about the shop"
                disabled={loading || parentLoading}
              />
            </FormGroup>
          </FullWidth>
        </FormGrid>

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <SubmitButton type="submit" disabled={loading || parentLoading}>
            {loading ? 'Adding...' : 'Add Shop'}
          </SubmitButton>
          <CancelButton type="button" onClick={onCancel} disabled={loading || parentLoading}>
            Cancel
          </CancelButton>
        </div>
      </form>
    </FormContainer>
  );
};

export default ShopForm;
