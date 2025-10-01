import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const PostService = () => {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    type: 'machine',
    name: '',
    description: '',
    pricePerDay: '',
    location: ''
  });

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    if (!user || !user.token) {
      console.error('User not logged in');
      return;
    }
    try {
      const res = await axios.post('/api/services', formData, {
        headers: { 'x-auth-token': user.token }
      });
      console.log('Service posted:', res.data);
    } catch (err) {
      console.error('Post service error:', err.response.data);
    }
  };

  if (!user || !['service_provider', 'laborer'].includes(user.role)) {
    return (
      <div className="container mt-5">
        <h2>Access Denied</h2>
        <p>Only service providers or laborers can post services. Please log in with the appropriate role.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="container mt-5">
      <h2>Post Service</h2>
      <div className="form-group mb-3">
        <label>Type</label>
        <select name="type" onChange={onChange} className="form-control">
          <option value="machine">Machine</option>
          <option value="equipment">Equipment</option>
          <option value="labor">Labor</option>
        </select>
      </div>
      <div className="form-group mb-3">
        <label>Name</label>
        <input name="name" onChange={onChange} placeholder="Name (e.g., Tractor)" className="form-control" />
      </div>
      <div className="form-group mb-3">
        <label>Description</label>
        <input name="description" onChange={onChange} placeholder="Description" className="form-control" />
      </div>
      <div className="form-group mb-3">
        <label>Price per Day</label>
        <input name="pricePerDay" onChange={onChange} placeholder="Price per Day" type="number" className="form-control" />
      </div>
      <div className="form-group mb-3">
        <label>Location</label>
        <input name="location" onChange={onChange} placeholder="Location" className="form-control" />
      </div>
      <button type="submit" className="btn btn-primary">Post Service</button>
    </form>
  );
};

export default PostService;