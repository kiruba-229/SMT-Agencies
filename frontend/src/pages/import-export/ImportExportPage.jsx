import React, { useState } from 'react';
import styled from 'styled-components';

const ImportExportContainer = styled.div`
  padding: 20px;
`;

const Section = styled.div`
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  margin-bottom: 20px;
`;

const UploadArea = styled.div`
  border: 2px dashed #ccc;
  border-radius: 8px;
  padding: 40px;
  text-align: center;
  margin: 20px 0;
  cursor: pointer;
  transition: border-color 0.3s;
  
  &:hover {
    border-color: #3498db;
  }
`;

const Button = styled.button`
  background-color: ${props => props.variant === 'success' ? '#2ecc71' : props.variant === 'primary' ? '#3498db' : '#95a5a6'};
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  margin: 5px;
  
  &:hover {
    opacity: 0.9;
  }
`;

const FileList = styled.ul`
  list-style: none;
  padding: 0;
`;

const FileListItem = styled.li`
  padding: 10px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ImportExportPage = () => {
  const [files, setFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});
  const [exportFormat, setExportFormat] = useState('csv');

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files);
    setFiles(prev => [...prev, ...newFiles]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const newFiles = Array.from(e.dataTransfer.files);
    setFiles(prev => [...prev, ...newFiles]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const simulateUpload = (fileIndex) => {
    setUploadProgress(prev => ({
      ...prev,
      [fileIndex]: 0
    }));

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        const currentProgress = prev[fileIndex] || 0;
        if (currentProgress >= 100) {
          clearInterval(interval);
          return prev;
        }
        return {
          ...prev,
          [fileIndex]: currentProgress + 10
        };
      });
    }, 200);
  };

  const handleExport = () => {
    alert(`Exporting data as ${exportFormat.toUpperCase()} format. This would typically trigger a download.`);
  };

  return (
    <ImportExportContainer>
      <h1>Import/Export Data</h1>
      
      <Section>
        <h2>Import Data</h2>
        <p>Upload agent records, product information, sales data, and other Nestlé partnership records.</p>
        
        <UploadArea 
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={() => document.getElementById('file-upload').click()}
        >
          <p>Drag and drop files here or click to browse</p>
          <p style={{ fontSize: '14px', color: '#7f8c8d' }}>Supported formats: CSV, Excel, JSON</p>
          <input 
            id="file-upload"
            type="file" 
            multiple 
            accept=".csv,.xlsx,.xls,.json"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
        </UploadArea>
        
        {files.length > 0 && (
          <div>
            <h3>Selected Files:</h3>
            <FileList>
              {files.map((file, index) => (
                <FileListItem key={index}>
                  <div>
                    <strong>{file.name}</strong> ({(file.size / 1024).toFixed(2)} KB)
                  </div>
                  <div>
                    {uploadProgress[index] !== undefined ? (
                      <span>Uploading: {uploadProgress[index]}%</span>
                    ) : (
                      <>
                        <Button 
                          variant="primary" 
                          onClick={() => simulateUpload(index)}
                        >
                          Upload
                        </Button>
                        <Button 
                          variant="primary"
                          onClick={() => removeFile(index)}
                        >
                          Remove
                        </Button>
                      </>
                    )}
                  </div>
                </FileListItem>
              ))}
            </FileList>
          </div>
        )}
      </Section>
      
      <Section>
        <h2>Export Data</h2>
        <p>Export agent records, product information, sales data, and reports in various formats.</p>
        
        <div style={{ marginBottom: '15px' }}>
          <label>Export Format: </label>
          <select 
            value={exportFormat} 
            onChange={(e) => setExportFormat(e.target.value)}
          >
            <option value="csv">CSV</option>
            <option value="excel">Excel (.xlsx)</option>
            <option value="json">JSON</option>
            <option value="pdf">PDF Report</option>
          </select>
        </div>
        
        <div>
          <Button variant="success" onClick={handleExport}>Export All Data</Button>
          <Button variant="primary" onClick={handleExport}>Export Filtered Data</Button>
        </div>
      </Section>
      
      <Section>
        <h2>Data Templates</h2>
        <p>Download templates to format your data correctly before importing.</p>
        
        <div>
          <Button variant="primary">Download Agent Template</Button>
          <Button variant="primary">Download Product Template</Button>
          <Button variant="primary">Download Sales Template</Button>
        </div>
      </Section>
    </ImportExportContainer>
  );
};

export default ImportExportPage;