import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import '../../styles/Register.css';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'farmer'
  });
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/auth/register', formData);
      setSuccessMessage('Registered successfully! Redirecting to login...');
      setErrorMessage('');
      console.log('Registered:', res.data);
      setTimeout(() => {
        navigate('/login?registered=true');
      }, 2000);
    } catch (err) {
      setErrorMessage(err.response?.data?.msg || 'Registration failed');
      setSuccessMessage('');
      console.error('Registration error:', err.response.data);
    }
  };

  return (
    <div className="register-container">
      {successMessage ? (
        <div className="success-message">{successMessage}</div>
      ) : (
        <div className="register-form-container">
          <form onSubmit={onSubmit} className="register-form">
            <h2>Register</h2>
            {errorMessage && <div className="error-message">{errorMessage}</div>}
            <div className="form-group">
              <label>Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={onChange}
                placeholder="Enter your name"
                className="form-control"
              />
            </div>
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
            <div className="form-group">
              <label>Role</label>
              <select name="role" value={formData.role} onChange={onChange} className="form-control">
                <option value="farmer">Farmer</option>
                <option value="consumer">Consumer</option>
                <option value="service_provider">Service Provider</option>
                <option value="laborer">Laborer</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary">Register</button>
          </form>
          <p className="login-link">
            Already registered? <Link to="/login">Login here</Link>
          </p>
        </div>
      )}
    </div>
  );
};

export default Register;