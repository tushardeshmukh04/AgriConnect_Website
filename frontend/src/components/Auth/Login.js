import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import '../../styles/Login.css';

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/auth/login', formData);
      login(res.data);
      setSuccessMessage('Logged in successfully! Redirecting...');
      setErrorMessage('');
      console.log('Logged in:', res.data);
      setTimeout(() => {
        const redirectPath = 
          res.data.user.role === 'farmer' ? '/post-crop' :
          res.data.user.role === 'consumer' ? '/browse-crops' :
          ['service_provider', 'laborer'].includes(res.data.user.role) ? '/post-service' : '/';
        navigate(redirectPath);
      }, 2000);
    } catch (err) {
      setErrorMessage(err.response?.data?.msg || 'Login failed');
      setSuccessMessage('');
      console.error('Login error:', err.response.data);
    }
  };

  return (
    <div className="login-container">
      {successMessage ? (
        <div className="success-message">{successMessage}</div>
      ) : (
        <form onSubmit={onSubmit} className="login-form">
          <h2>Login</h2>
          {errorMessage && <div className="error-message">{errorMessage}</div>}
          <div className="form-group">
            <label>Email</label>
            <input
              name="email"
              value={formData.email}
              onChange={onChange}
              placeholder="Enter your email"
              className="form-control"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={onChange}
              placeholder="Enter your password"
              className="form-control"
            />
          </div>
          <button type="submit" className="btn btn-primary">Login</button>
        </form>
      )}
    </div>
  );
};

export default Login;