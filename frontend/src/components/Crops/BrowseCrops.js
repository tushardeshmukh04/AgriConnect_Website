import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import '../../styles/BrowseCrops.css';

const BrowseCrops = () => {
  const { user } = useContext(AuthContext);
  const [crops, setCrops] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [quantity, setQuantity] = useState('');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchCrops = async () => {
      try {
        const res = await axios.get('/api/crops');
        setCrops(res.data);
        setErrorMessage('');
      } catch (err) {
        setErrorMessage(err.response?.data?.msg || 'Failed to fetch crops');
        console.error('Fetch crops error:', err.response?.data);
      }
    };
    fetchCrops();
  }, []);

  const buyCrop = async (cropId, quantity) => {
    if (!user || !user.token) {
      setErrorMessage('Please log in to buy crops');
      setSuccessMessage('');
      return;
    }
    if (user.role !== 'consumer') {
      setErrorMessage('Only consumers can buy crops');
      setSuccessMessage('');
      return;
    }
    if (!quantity || quantity <= 0) {
      setErrorMessage('Please enter a valid quantity');
      setSuccessMessage('');
      return;
    }
    try {
      const res = await axios.post(`/api/crops/buy/${cropId}`, { quantity }, {
        headers: { 'x-auth-token': user.token }
      });
      setSuccessMessage(`Successfully purchased ${quantity} units of ${res.data.item.name}!`);
      setErrorMessage('');
      console.log('Crop purchased:', res.data);
      // Refresh crops
      const updatedCrops = await axios.get('/api/crops');
      setCrops(updatedCrops.data);
      setShowModal(false);
      setQuantity('');
    } catch (err) {
      setErrorMessage(err.response?.data?.msg || 'Failed to buy crop');
      setSuccessMessage('');
      console.error('Buy crop error:', err.response?.data);
    }
  };

  const handleBuyClick = (crop) => {
    setSelectedCrop(crop);
    setShowModal(true);
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleModalSubmit = (e) => {
    e.preventDefault();
    buyCrop(selectedCrop._id, parseInt(quantity));
  };

  return (
    <div className="browse-crops-container">
      <h2>Available Crops</h2>
      {successMessage && <div className="success-message">{successMessage}</div>}
      {errorMessage && <div className="error-message">{errorMessage}</div>}
      {crops.length === 0 ? (
        <p>No crops available</p>
      ) : (
        <div className="crop-grid">
          {crops.map(crop => (
            <div key={crop._id} className="crop-card">
              {crop.image && <img src={crop.image} alt={crop.name} className="crop-image" />}
              <h3 className="crop-name">{crop.name}</h3>
              <p className="crop-description">{crop.description}</p>
              <p className="crop-price">${crop.price}/unit</p>
              <p className="crop-quantity">Quantity: {crop.quantity}</p>
              <p className="crop-location">Location: {crop.location}</p>
              {user && user.role === 'consumer' && (
                <button onClick={() => handleBuyClick(crop)} className="buy-button">Buy</button>
              )}
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>Purchase {selectedCrop?.name}</h3>
            <form onSubmit={handleModalSubmit}>
              <div className="form-group">
                <label>Quantity (Available: {selectedCrop?.quantity})</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Enter quantity"
                  className="form-control"
                  min="1"
                  max={selectedCrop?.quantity}
                />
              </div>
              <button type="submit" className="btn btn-primary">Confirm Purchase</button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrowseCrops;