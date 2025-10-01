import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const BrowseServices = () => {
  const { user } = useContext(AuthContext);
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get('/api/services');
        setServices(res.data);
      } catch (err) {
        console.error('Fetch services error:', err.response.data);
      }
    };
    fetchServices();
  }, []);

  const hireService = async (id, duration) => {
    if (!user || !user.token) {
      console.error('User not logged in');
      return;
    }
    try {
      const res = await axios.post(`/api/services/hire/${id}`, { duration }, {
        headers: { 'x-auth-token': user.token }
      });
      console.log('Service hired:', res.data);
    } catch (err) {
      console.error('Hire service error:', err.response.data);
    }
  };

  const handleHire = (id) => {
    const duration = prompt('Enter duration in days:');
    if (duration) hireService(id, parseInt(duration));
  };

  return (
    <div className="container mt-5">
      <h2>Available Services</h2>
      {services.length === 0 ? (
        <p>No services available</p>
      ) : (
        services.map(service => (
          <div key={service._id} className="card mb-3">
            <div className="card-body">
              <h5 className="card-title">{service.name} ({service.type})</h5>
              <p className="card-text">${service.pricePerDay}/day</p>
              <button onClick={() => handleHire(service._id)} className="btn btn-success">Hire</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default BrowseServices;