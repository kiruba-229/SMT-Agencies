import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';

const FormContainer = styled.div`
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  max-width: 900px;
  margin: 0 auto;
`;

const FormTitle = styled.h2`
  color: #333;
  margin-bottom: 30px;
  font-size: 24px;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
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
  margin-bottom: 8px;
  font-weight: 600;
  color: #333;
  font-size: 14px;

  &::after {
    content: ${props => (props.required ? '"*"' : '""')};
    color: red;
    margin-left: 4px;
  }
`;

const Input = styled.input`
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.3s;

  &:focus {
    outline: none;
    border-color: #4CAF50;
    box-shadow: 0 0 5px rgba(76, 175, 80, 0.3);
  }

  &:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
  }
`;

const Select = styled.select`
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.3s;

  &:focus {
    outline: none;
    border-color: #4CAF50;
    box-shadow: 0 0 5px rgba(76, 175, 80, 0.3);
  }

  &:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
  }
`;

const TextArea = styled.textarea`
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  resize: vertical;
  min-height: 100px;
  font-family: inherit;
  transition: border-color 0.3s;

  &:focus {
    outline: none;
    border-color: #4CAF50;
    box-shadow: 0 0 5px rgba(76, 175, 80, 0.3);
  }

  &:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 30px;
`;

const Button = styled.button`
  padding: 12px 24px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const SubmitButton = styled(Button)`
  background-color: #4CAF50;
  color: white;

  &:hover:not(:disabled) {
    background-color: #45a049;
  }
`;

const ResetButton = styled(Button)`
  background-color: #f44336;
  color: white;

  &:hover:not(:disabled) {
    background-color: #da190b;
  }
`;

const ErrorMessage = styled.div`
  background-color: #ffebee;
  color: #c62828;
  padding: 12px;
  border-radius: 4px;
  margin-bottom: 20px;
  border-left: 4px solid #c62828;
`;

const SuccessMessage = styled.div`
  background-color: #e8f5e9;
  color: #2e7d32;
  padding: 12px;
  border-radius: 4px;
  margin-bottom: 20px;
  border-left: 4px solid #2e7d32;
`;

const TagInput = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  min-height: 44px;
  align-items: center;
`;

const Tag = styled.div`
  background-color: #4CAF50;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;

  button {
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    font-size: 14px;

    &:hover {
      color: #f0f0f0;
    }
  }
`;

const ProjectForm = ({ projectId = null, onSuccess = null }) => {
  const [formData, setFormData] = useState({
    projectName: '',
    clientName: '',
    description: '',
    category: 'Training',
    budget: '',
    currency: 'USD',
    startDate: '',
    endDate: '',
    projectManager: '',
    teamMembers: [],
    status: 'Planning',
    priority: 'Medium',
    deliverables: '',
    notes: '',
    attachments: []
  });

  const [teamInput, setTeamInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (projectId) {
      fetchProject();
    }
  }, [projectId]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchProject = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:5001/api/projects/${projectId}`);
      if (response.data.success) {
        setFormData(response.data.data);
      }
    } catch (err) {
      setError('Failed to load project details');
      console.error(err);
    } finally {
      setLoading(false);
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

  const handleAddTeamMember = () => {
    if (teamInput.trim() && !formData.teamMembers.includes(teamInput.trim())) {
      setFormData(prev => ({
        ...prev,
        teamMembers: [...prev.teamMembers, teamInput.trim()]
      }));
      setTeamInput('');
    }
  };

  const handleRemoveTeamMember = (member) => {
    setFormData(prev => ({
      ...prev,
      teamMembers: prev.teamMembers.filter(m => m !== member)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      setLoading(true);

      // Validation
      if (!formData.projectName || !formData.clientName || !formData.startDate || !formData.endDate) {
        setError('Please fill in all required fields');
        return;
      }

      if (new Date(formData.startDate) > new Date(formData.endDate)) {
        setError('End date must be after start date');
        return;
      }

      let response;
      if (projectId) {
        const payload = {
          ...formData,
          budget: parseFloat(formData.budget) || 0
        };
        response = await axios.put(`http://localhost:5001/api/projects/${projectId}`, payload);
      } else {
        const payload = {
          ...formData,
          budget: parseFloat(formData.budget) || 0
        };
        response = await axios.post('http://localhost:5001/api/projects', payload);
      }

      if (response.data.success) {
        setSuccess(response.data.message);
        if (!projectId) {
          resetForm();
        }
        if (onSuccess) {
          onSuccess(response.data.data);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      projectName: '',
      clientName: '',
      description: '',
      category: 'Training',
      budget: '',
      currency: 'USD',
      startDate: '',
      endDate: '',
      projectManager: '',
      teamMembers: [],
      status: 'Planning',
      priority: 'Medium',
      deliverables: '',
      notes: '',
      attachments: []
    });
    setTeamInput('');
  };

  return (
    <FormContainer>
      <FormTitle>{projectId ? 'Edit Project' : 'Create New Project'}</FormTitle>

      {error && <ErrorMessage>{error}</ErrorMessage>}
      {success && <SuccessMessage>{success}</SuccessMessage>}

      <form onSubmit={handleSubmit}>
        <FormGrid>
          {/* Project Name */}
          <FormGroup>
            <Label required>Project Name</Label>
            <Input
              type="text"
              name="projectName"
              value={formData.projectName}
              onChange={handleInputChange}
              placeholder="Enter project name"
              disabled={loading}
            />
          </FormGroup>

          {/* Client Name */}
          <FormGroup>
            <Label required>Client Name</Label>
            <Input
              type="text"
              name="clientName"
              value={formData.clientName}
              onChange={handleInputChange}
              placeholder="e.g., Nestlé, Local Business"
              disabled={loading}
            />
          </FormGroup>

          {/* Category */}
          <FormGroup>
            <Label required>Category</Label>
            <Select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              disabled={loading}
            >
              <option>Training</option>
              <option>Consulting</option>
              <option>Development</option>
              <option>Marketing</option>
              <option>Research</option>
              <option>Other</option>
            </Select>
          </FormGroup>

          {/* Status */}
          <FormGroup>
            <Label required>Status</Label>
            <Select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              disabled={loading}
            >
              <option>Planning</option>
              <option>Active</option>
              <option>On-Hold</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </Select>
          </FormGroup>

          {/* Budget */}
          <FormGroup>
            <Label required>Budget</Label>
            <Input
              type="number"
              name="budget"
              value={formData.budget}
              onChange={handleInputChange}
              placeholder="Enter budget amount"
              min="0"
              step="0.01"
              disabled={loading}
            />
          </FormGroup>

          {/* Currency */}
          <FormGroup>
            <Label>Currency</Label>
            <Select
              name="currency"
              value={formData.currency}
              onChange={handleInputChange}
              disabled={loading}
            >
              <option>USD</option>
              <option>EUR</option>
              <option>GBP</option>
              <option>INR</option>
              <option>AED</option>
            </Select>
          </FormGroup>

          {/* Start Date */}
          <FormGroup>
            <Label required>Start Date</Label>
            <Input
              type="date"
              name="startDate"
              value={formData.startDate?.split('T')[0] || ''}
              onChange={handleInputChange}
              disabled={loading}
            />
          </FormGroup>

          {/* End Date */}
          <FormGroup>
            <Label required>End Date</Label>
            <Input
              type="date"
              name="endDate"
              value={formData.endDate?.split('T')[0] || ''}
              onChange={handleInputChange}
              disabled={loading}
            />
          </FormGroup>

          {/* Project Manager */}
          <FormGroup>
            <Label required>Project Manager</Label>
            <Input
              type="text"
              name="projectManager"
              value={formData.projectManager}
              onChange={handleInputChange}
              placeholder="Enter project manager name"
              disabled={loading}
            />
          </FormGroup>

          {/* Priority */}
          <FormGroup>
            <Label>Priority</Label>
            <Select
              name="priority"
              value={formData.priority}
              onChange={handleInputChange}
              disabled={loading}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Critical</option>
            </Select>
          </FormGroup>

          {/* Description */}
          <FullWidth>
            <FormGroup>
              <Label required>Description</Label>
              <TextArea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter detailed project description"
                disabled={loading}
              />
            </FormGroup>
          </FullWidth>

          {/* Deliverables */}
          <FullWidth>
            <FormGroup>
              <Label>Deliverables</Label>
              <TextArea
                name="deliverables"
                value={formData.deliverables}
                onChange={handleInputChange}
                placeholder="List project deliverables"
                disabled={loading}
              />
            </FormGroup>
          </FullWidth>

          {/* Team Members */}
          <FullWidth>
            <FormGroup>
              <Label>Team Members</Label>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                <Input
                  type="text"
                  value={teamInput}
                  onChange={(e) => setTeamInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTeamMember())}
                  placeholder="Enter team member name and press Enter"
                  disabled={loading}
                  style={{ flex: 1 }}
                />
                <Button
                  type="button"
                  onClick={handleAddTeamMember}
                  disabled={loading}
                  style={{ background: '#2196F3', color: 'white' }}
                >
                  Add
                </Button>
              </div>
              {formData.teamMembers.length > 0 && (
                <TagInput>
                  {formData.teamMembers.map(member => (
                    <Tag key={member}>
                      {member}
                      <button
                        type="button"
                        onClick={() => handleRemoveTeamMember(member)}
                      >
                        ×
                      </button>
                    </Tag>
                  ))}
                </TagInput>
              )}
            </FormGroup>
          </FullWidth>

          {/* Notes */}
          <FullWidth>
            <FormGroup>
              <Label>Additional Notes</Label>
              <TextArea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Any additional notes or comments"
                disabled={loading}
              />
            </FormGroup>
          </FullWidth>
        </FormGrid>

        <ButtonGroup>
          <SubmitButton type="submit" disabled={loading}>
            {loading ? 'Saving...' : projectId ? 'Update Project' : 'Create Project'}
          </SubmitButton>
          <ResetButton
            type="button"
            onClick={resetForm}
            disabled={loading}
          >
            Clear Form
          </ResetButton>
        </ButtonGroup>
      </form>
    </FormContainer>
  );
};

export default ProjectForm;
