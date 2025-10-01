import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import '../../styles/PostCrop.css';

const PostCrop = () => {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    location: ''
  });
  const [image, setImage] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onImageChange = e => setImage(e.target.files[0]);

  const onSubmit = async e => {
    e.preventDefault();
    if (!user || !user.token) {
      setErrorMessage('Please log in to post a crop');
      return;
    }
    const data = new FormData();
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('price', formData.price);
    data.append('quantity', formData.quantity);
    data.append('location', formData.location);
    if (image) {
      data.append('image', image);
    }

    try {
      const res = await axios.post('/api/crops', data, {
        headers: { 
          'x-auth-token': user.token,
          'Content-Type': 'multipart/form-data'
        }
      });
      setSuccessMessage('Crop posted successfully!');
      setErrorMessage('');
      console.log('Crop posted:', res.data);
      setFormData({ name: '', description: '', price: '', quantity: '', location: '' });
      setImage(null);
    } catch (err) {
      setErrorMessage(err.response?.data?.msg || 'Failed to post crop');
      setSuccessMessage('');
      console.error('Post crop error:', err.response.data);
    }
  };

  if (!user || user.role !== 'farmer') {
    return (
      <div className="container mt-5">
        <h2>Access Denied</h2>
        <p>Only farmers can post crops. Please log in as a farmer.</p>
      </div>
    );
  }

  return (
    <div className="post-crop-container">
      <form onSubmit={onSubmit} className="post-crop-form">
        <h2>Post Crop</h2>
        {successMessage && <div className="success-message">{successMessage}</div>}
        {errorMessage && <div className="error-message">{errorMessage}</div>}
        <div className="form-group">
          <label>Image</label>
          <input type="file" onChange={onImageChange} accept="image/*" className="form-control" />
        </div>
        <div className="form-group">
          <label>Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={onChange}
            placeholder="Crop Name (e.g., Wheat)"
            className="form-control"
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <input
            name="description"
            value={formData.description}
            onChange={onChange}
            placeholder="Description"
            className="form-control"
          />
        </div>
        <div className="form-group">
          <label>Price</label>
          <input
            name="price"
            value={formData.price}
            onChange={onChange}
            placeholder="Price per unit"
            type="number"
            className="form-control"
          />
        </div>
        <div className="form-group">
          <label>Quantity</label>
          <input
            name="quantity"
            value={formData.quantity}
            onChange={onChange}
            placeholder="Quantity"
            type="number"
            className="form-control"
          />
        </div>
        <div className="form-group">
          <label>Location</label>
          <input
            name="location"
            value={formData.location}
            onChange={onChange}
            placeholder="Location"
            className="form-control"
          />
        </div>
        <button type="submit" className="btn btn-primary">Post Crop</button>
      </form>
    </div>
  );
};

export default PostCrop;