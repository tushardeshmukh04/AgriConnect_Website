import { Routes, Route } from 'react-router-dom';
import PostService from './components/Services/PostService';
import BrowseServices from './components/Services/BrowseServices';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Home from './components/Home';
import PostCrop from './components/Crops/PostCrop';
import BrowseCrops from './components/Crops/BrowseCrops';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/post-service"
        element={<PrivateRoute allowedRoles={['service_provider', 'laborer']}><PostService /></PrivateRoute>}
      />
      <Route
        path="/browse-services"
        element={<PrivateRoute allowedRoles={['farmer']}><BrowseServices /></PrivateRoute>}
      />
      <Route
        path="/post-crop"
        element={<PrivateRoute allowedRoles={['farmer']}><PostCrop /></PrivateRoute>}
      />
      <Route path="/browse-crops" element={<BrowseCrops />} />
    </Routes>
  );
}

export default App;