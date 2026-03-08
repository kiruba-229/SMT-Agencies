import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const NotFoundContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 80vh;
  text-align: center;
  padding: 20px;
`;

const NotFoundTitle = styled.h1`
  font-size: 4rem;
  color: #e74c3c;
  margin-bottom: 20px;
`;

const NotFoundText = styled.p`
  font-size: 1.2rem;
  color: #7f8c8d;
  margin-bottom: 30px;
`;

const HomeLink = styled(Link)`
  display: inline-block;
  background-color: #3498db;
  color: white;
  padding: 12px 24px;
  text-decoration: none;
  border-radius: 4px;
  transition: background-color 0.3s;
  
  &:hover {
    background-color: #2980b9;
  }
`;

const NotFoundPage = () => {
  return (
    <NotFoundContainer>
      <NotFoundTitle>404</NotFoundTitle>
      <NotFoundText>Oops! The page you're looking for doesn't exist.</NotFoundText>
      <HomeLink to="/dashboard">Go Back to Dashboard</HomeLink>
    </NotFoundContainer>
  );
};

export default NotFoundPage;