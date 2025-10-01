import React, { useState } from 'react';
import axios from 'axios';

const HireService = ({ serviceId }) => {  // Pass serviceId as prop if using from BrowseServices
  const [duration, setDuration] = useState('');

  const onSubmit = async e => {
    e.preventDefault();
    const token = localStorage.getItem('token');  // Later from localStorage (Step 13)
    try {
      const res = await axios.post(`/api/services/hire/${serviceId}`, { duration: parseInt(duration) }, { headers: { 'x-auth-token': token } });
      console.log(res.data);
    } catch (err) {
      console.error(err.response.data);
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <input name="duration" value={duration} onChange={e => setDuration(e.target.value)} placeholder="Duration in days" type="number" />
      <button type="submit">Hire</button>
    </form>
  );
};

export default HireService;