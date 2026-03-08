import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';

const FormContainer = styled.div`
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  max-width: 1000px;
`;

const FormTitle = styled.h2`
  color: #333;
  margin-bottom: 25px;
  font-size: 22px;
`;

const FormSection = styled.div`
  margin-bottom: 25px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;

  &:last-child {
    border-bottom: none;
  }
`;

const SectionTitle = styled.h4`
  color: #555;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 15px;
  text-transform: uppercase;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin-bottom: 15px;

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

  &:disabled {
    background-color: #f5f5f5;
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

  &:disabled {
    background-color: #f5f5f5;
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

const ProductsContainer = styled.div`
  background: #f9f9f9;
  padding: 15px;
  border-radius: 6px;
  margin-bottom: 15px;
`;

const ProductItem = styled.div`
  background: white;
  padding: 12px;
  border-radius: 4px;
  margin-bottom: 10px;
  border: 1px solid #e0e0e0;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 0.5fr;
  gap: 10px;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Button = styled.button`
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  font-size: 12px;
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

const AddButton = styled(Button)`
  background-color: #2196F3;
  color: white;

  &:hover {
    background-color: #1976D2;
  }
`;

const RemoveButton = styled(Button)`
  background-color: #f44336;
  color: white;
  padding: 4px 8px;
  font-size: 11px;

  &:hover {
    background-color: #da190b;
  }
`;

const SubmitButton = styled(Button)`
  background-color: #4CAF50;
  color: white;
  padding: 12px 24px;
  font-size: 14px;

  &:hover {
    background-color: #45a049;
  }
`;

const CancelButton = styled(Button)`
  background-color: #757575;
  color: white;
  padding: 12px 24px;
  font-size: 14px;

  &:hover {
    background-color: #616161;
  }
`;

const ErrorMessage = styled.div`
  background-color: #ffebee;
  color: #c62828;
  padding: 12px;
  border-radius: 4px;
  margin-bottom: 20px;
  font-size: 13px;
  border-left: 4px solid #c62828;
`;

const Summary = styled.div`
  background: #f0f0f0;
  padding: 15px;
  border-radius: 4px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const SummaryItem = styled.div`
  text-align: center;

  .label {
    font-size: 12px;
    color: #666;
    margin-bottom: 5px;
  }

  .value {
    font-size: 18px;
    font-weight: 600;
    color: #333;
  }
`;

const SalesOrderForm = ({ onSuccess, onCancel, isLoading: parentLoading }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [shops, setShops] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);

  const [formData, setFormData] = useState({
    shopId: '',
    shopName: '',
    agent: '',
    orderDate: new Date().toISOString().split('T')[0],
    deliveryDate: '',
    expectedDeliveryDate: '',
    deliveryAddress: '',
    subtotal: 0,
    discount: 0,
    discountType: 'Fixed',
    tax: 0,
    totalAmount: 0,
    orderStatus: 'Pending',
    paymentStatus: 'Pending',
    paymentMethod: 'Cash',
    invoiceNumber: '',
    trackingNumber: '',
    deliveryNotes: '',
    internalNotes: ''
  });

  useEffect(() => {
    fetchShopsAndProducts();
  }, []);

  const fetchShopsAndProducts = async () => {
    try {
      const [shopsRes, productsRes] = await Promise.all([
        axios.get('http://localhost:5001/api/shops'),
        axios.get('http://localhost:5001/api/products')
      ]);
      setShops(shopsRes.data.data || []);
      setProducts(productsRes.data.data || []);
    } catch (err) {
      setError('Failed to load shops or products');
      console.error(err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleShopChange = (e) => {
    const shopId = e.target.value;
    const selectedShop = shops.find(s => s._id === shopId);
    setFormData(prev => ({
      ...prev,
      shopId,
      shopName: selectedShop?.shopName || '',
      deliveryAddress: selectedShop?.address || ''
    }));
  };

  const addProduct = () => {
    setSelectedProducts(prev => [...prev, {
      productId: '',
      productName: '',
      productSKU: '',
      quantity: 1,
      unitPrice: 0,
      totalPrice: 0,
      notes: ''
    }]);
  };

  const updateProduct = (index, field, value) => {
    const updated = [...selectedProducts];
    updated[index][field] = value;

    // Auto-calculate totalPrice
    if (field === 'quantity' || field === 'unitPrice') {
      updated[index].totalPrice = parseFloat(updated[index].quantity || 0) * parseFloat(updated[index].unitPrice || 0);
    }

    // If product is selected, fetch product details
    if (field === 'productId') {
      const product = products.find(p => p._id === value);
      if (product) {
        updated[index].productName = product.productName;
        updated[index].productSKU = product.productSKU;
        updated[index].unitPrice = product.unitPrice;
        updated[index].totalPrice = parseFloat(product.unitPrice) * parseFloat(updated[index].quantity || 1);
      }
    }

    setSelectedProducts(updated);
    calculateTotals(updated);
  };

  const removeProduct = (index) => {
    const updated = selectedProducts.filter((_, i) => i !== index);
    setSelectedProducts(updated);
    calculateTotals(updated);
  };

  const calculateTotals = (items) => {
    const subtotal = items.reduce((sum, item) => sum + (item.totalPrice || 0), 0);
    let discount = parseFloat(formData.discount) || 0;
    if (formData.discountType === 'Percentage') {
      discount = (subtotal * discount) / 100;
    }
    const tax = parseFloat(formData.tax) || 0;
    const totalAmount = subtotal - discount + tax;

    setFormData(prev => ({
      ...prev,
      subtotal,
      totalAmount
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.shopId || !formData.agent || selectedProducts.length === 0) {
      setError('Please fill in all required fields and add at least one product');
      return;
    }

    try {
      setLoading(true);
      // Normalize selected products and numeric fields
      const productsPayload = selectedProducts.map(p => ({
        productId: p.productId,
        productName: p.productName,
        productSKU: p.productSKU,
        quantity: parseInt(p.quantity, 10) || 0,
        unitPrice: parseFloat(p.unitPrice) || 0,
        totalPrice: parseFloat(p.totalPrice) || 0,
        notes: p.notes || ''
      }));

      const orderData = {
        ...formData,
        products: productsPayload,
        subtotal: parseFloat(formData.subtotal) || 0,
        discount: parseFloat(formData.discount) || 0,
        tax: parseFloat(formData.tax) || 0,
        totalAmount: parseFloat(formData.totalAmount) || 0
      };

      const response = await axios.post('http://localhost:5001/api/salesorders', orderData);
      if (response.data.success) {
        if (onSuccess) onSuccess();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create sales order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormContainer>
      <FormTitle>Create Sales Order</FormTitle>
      {error && <ErrorMessage>{error}</ErrorMessage>}

      <form onSubmit={handleSubmit}>
        {/* Order Information */}
        <FormSection>
          <SectionTitle>Order Information</SectionTitle>
          <FormGrid>
            <FormGroup>
              <Label required>Shop</Label>
              <Select
                value={formData.shopId}
                onChange={handleShopChange}
                disabled={loading || parentLoading}
              >
                <option value="">Select a shop</option>
                {shops.map(shop => (
                  <option key={shop._id} value={shop._id}>{shop.shopName}</option>
                ))}
              </Select>
            </FormGroup>

            <FormGroup>
              <Label required>Salesperson/Agent</Label>
              <Input
                type="text"
                name="agent"
                value={formData.agent}
                onChange={handleInputChange}
                placeholder="Agent name"
                disabled={loading || parentLoading}
              />
            </FormGroup>

            <FormGroup>
              <Label>Order Date</Label>
              <Input
                type="date"
                name="orderDate"
                value={formData.orderDate}
                onChange={handleInputChange}
                disabled={loading || parentLoading}
              />
            </FormGroup>

            <FormGroup>
              <Label>Invoice Number</Label>
              <Input
                type="text"
                name="invoiceNumber"
                value={formData.invoiceNumber}
                onChange={handleInputChange}
                placeholder="INV-001"
                disabled={loading || parentLoading}
              />
            </FormGroup>

            <FullWidth>
              <FormGroup>
                <Label>Delivery Address</Label>
                <Input
                  type="text"
                  name="deliveryAddress"
                  value={formData.deliveryAddress}
                  onChange={handleInputChange}
                  placeholder="Delivery address"
                  disabled={loading || parentLoading}
                />
              </FormGroup>
            </FullWidth>
          </FormGrid>
        </FormSection>

        {/* Products Section */}
        <FormSection>
          <SectionTitle>Products</SectionTitle>
          <ProductsContainer>
            {selectedProducts.length > 0 && (
              <ProductItem style={{ background: '#e8f5e9', marginBottom: '10px' }}>
                <strong>Product</strong>
                <strong>Qty</strong>
                <strong>Unit Price</strong>
                <strong>Total</strong>
                <strong></strong>
              </ProductItem>
            )}

            {selectedProducts.map((item, index) => (
              <ProductItem key={index}>
                <Select
                  value={item.productId}
                  onChange={(e) => updateProduct(index, 'productId', e.target.value)}
                  disabled={loading || parentLoading}
                >
                  <option value="">Select product</option>
                  {products.filter(p => p.status === 'Active').map(product => (
                    <option key={product._id} value={product._id}>
                      {product.productName} ({product.productSKU})
                    </option>
                  ))}
                </Select>

                <Input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => updateProduct(index, 'quantity', e.target.value)}
                  min="1"
                  disabled={loading || parentLoading}
                  placeholder="Qty"
                />

                <Input
                  type="number"
                  value={item.unitPrice}
                  disabled
                  placeholder="0.00"
                />

                <Input
                  type="number"
                  value={item.totalPrice.toFixed(2)}
                  disabled
                  placeholder="0.00"
                />

                <RemoveButton
                  type="button"
                  onClick={() => removeProduct(index)}
                  disabled={loading || parentLoading}
                >
                  Remove
                </RemoveButton>
              </ProductItem>
            ))}

            <AddButton
              type="button"
              onClick={addProduct}
              disabled={loading || parentLoading}
            >
              + Add Product
            </AddButton>
          </ProductsContainer>
        </FormSection>

        {/* Order Summary */}
        {selectedProducts.length > 0 && (
          <Summary>
            <SummaryItem>
              <div className="label">Subtotal</div>
              <div className="value">${formData.subtotal.toFixed(2)}</div>
            </SummaryItem>
            <SummaryItem>
              <div className="label">Discount</div>
              <div className="value">${(parseFloat(formData.discount) || 0).toFixed(2)}</div>
            </SummaryItem>
            <SummaryItem>
              <div className="label">Tax</div>
              <div className="value">${(parseFloat(formData.tax) || 0).toFixed(2)}</div>
            </SummaryItem>
            <SummaryItem>
              <div className="label">Total Amount</div>
              <div className="value" style={{ color: '#4CAF50' }}>${formData.totalAmount.toFixed(2)}</div>
            </SummaryItem>
          </Summary>
        )}

        {/* Pricing & Discount */}
        <FormSection>
          <SectionTitle>Pricing & Discount</SectionTitle>
          <FormGrid>
            <FormGroup>
              <Label>Discount</Label>
              <Input
                type="number"
                name="discount"
                value={formData.discount}
                onChange={handleInputChange}
                min="0"
                step="0.01"
                disabled={loading || parentLoading}
              />
            </FormGroup>

            <FormGroup>
              <Label>Discount Type</Label>
              <Select
                name="discountType"
                value={formData.discountType}
                onChange={handleInputChange}
                disabled={loading || parentLoading}
              >
                <option>Fixed</option>
                <option>Percentage</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Tax (%)</Label>
              <Input
                type="number"
                name="tax"
                value={formData.tax}
                onChange={handleInputChange}
                min="0"
                step="0.01"
                disabled={loading || parentLoading}
              />
            </FormGroup>
          </FormGrid>
        </FormSection>

        {/* Delivery & Payment */}
        <FormSection>
          <SectionTitle>Delivery & Payment</SectionTitle>
          <FormGrid>
            <FormGroup>
              <Label>Expected Delivery Date</Label>
              <Input
                type="date"
                name="expectedDeliveryDate"
                value={formData.expectedDeliveryDate}
                onChange={handleInputChange}
                disabled={loading || parentLoading}
              />
            </FormGroup>

            <FormGroup>
              <Label>Order Status</Label>
              <Select
                name="orderStatus"
                value={formData.orderStatus}
                onChange={handleInputChange}
                disabled={loading || parentLoading}
              >
                <option>Pending</option>
                <option>Confirmed</option>
                <option>Dispatched</option>
                <option>In Transit</option>
                <option>Delivered</option>
                <option>Cancelled</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Payment Method</Label>
              <Select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleInputChange}
                disabled={loading || parentLoading}
              >
                <option>Cash</option>
                <option>Check</option>
                <option>Bank Transfer</option>
                <option>Card</option>
                <option>Credit</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Payment Status</Label>
              <Select
                name="paymentStatus"
                value={formData.paymentStatus}
                onChange={handleInputChange}
                disabled={loading || parentLoading}
              >
                <option>Pending</option>
                <option>Partial</option>
                <option>Paid</option>
                <option>Overdue</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Tracking Number</Label>
              <Input
                type="text"
                name="trackingNumber"
                value={formData.trackingNumber}
                onChange={handleInputChange}
                placeholder="TRACK-001"
                disabled={loading || parentLoading}
              />
            </FormGroup>

            <FullWidth>
              <FormGroup>
                <Label>Delivery Notes</Label>
                <TextArea
                  name="deliveryNotes"
                  value={formData.deliveryNotes}
                  onChange={handleInputChange}
                  placeholder="Special delivery instructions"
                  disabled={loading || parentLoading}
                />
              </FormGroup>
            </FullWidth>

            <FullWidth>
              <FormGroup>
                <Label>Internal Notes</Label>
                <TextArea
                  name="internalNotes"
                  value={formData.internalNotes}
                  onChange={handleInputChange}
                  placeholder="Internal notes for team"
                  disabled={loading || parentLoading}
                />
              </FormGroup>
            </FullWidth>
          </FormGrid>
        </FormSection>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '10px', marginTop: '25px' }}>
          <SubmitButton type="submit" disabled={loading || parentLoading}>
            {loading ? 'Creating Order...' : 'Create Sales Order'}
          </SubmitButton>
          <CancelButton type="button" onClick={onCancel} disabled={loading || parentLoading}>
            Cancel
          </CancelButton>
        </div>
      </form>
    </FormContainer>
  );
};

export default SalesOrderForm;
