import React, { useState } from 'react';
import styled from 'styled-components';

const ServicesContainer = styled.div`
  padding: 20px;
`;

const ServiceCard = styled.div`
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  margin-bottom: 20px;
`;

const ServiceHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
`;

const ServiceTitle = styled.h2`
  margin: 0;
  color: #2c3e50;
`;

const ServiceDescription = styled.p`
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

const AcademicServicesPage = () => {
  const [services, setServices] = useState([
    {
      id: 1,
      name: 'Admission Consulting',
      description: 'Guidance through university admission processes',
      price: 500,
      duration: '2 weeks'
    },
    {
      id: 2,
      name: 'Thesis Writing Assistance',
      description: 'Help with research paper and thesis writing',
      price: 1200,
      duration: '4 weeks'
    },
    {
      id: 3,
      name: 'Career Counseling',
      description: 'Career guidance and planning services',
      price: 300,
      duration: '1 week'
    },
    {
      id: 4,
      name: 'Language Training',
      description: 'English proficiency and academic writing courses',
      price: 800,
      duration: '6 weeks'
    }
  ]);
  
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    duration: ''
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
    const newService = {
      id: services.length + 1,
      ...formData,
      price: parseFloat(formData.price)
    };
    
    setServices(prev => [...prev, newService]);
    setFormData({ name: '', description: '', price: '', duration: '' });
    setShowForm(false);
  };

  const deleteService = (id) => {
    setServices(prev => prev.filter(service => service.id !== id));
  };

  return (
    <ServicesContainer>
      <h1>Academic Services</h1>
      
      <Button variant="primary" onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Add New Service'}
      </Button>
      
      {showForm && (
        <Form onSubmit={handleSubmit}>
          <h3>Add New Service</h3>
          <FormGroup>
            <Label htmlFor="name">Service Name</Label>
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
            <Label htmlFor="price">Price ($)</Label>
            <Input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              required
            />
          </FormGroup>
          
          <FormGroup>
            <Label htmlFor="duration">Duration</Label>
            <Input
              type="text"
              id="duration"
              name="duration"
              value={formData.duration}
              onChange={handleInputChange}
              required
            />
          </FormGroup>
          
          <Button type="submit" variant="primary">Save Service</Button>
        </Form>
      )}
      
      {services.map(service => (
        <ServiceCard key={service.id}>
          <ServiceHeader>
            <ServiceTitle>{service.name}</ServiceTitle>
            <div>
              <Button variant="primary">Edit</Button>
              <Button variant="danger" onClick={() => deleteService(service.id)}>Delete</Button>
            </div>
          </ServiceHeader>
          
          <ServiceDescription>{service.description}</ServiceDescription>
          
          <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <strong>Price:</strong> ${service.price}
            </div>
            <div>
              <strong>Duration:</strong> {service.duration}
            </div>
          </div>
        </ServiceCard>
      ))}
    </ServicesContainer>
  );
};

export default AcademicServicesPage;