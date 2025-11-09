import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { equipmentAPI, usersAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const AdminPanel = () => {
  const { isAdmin, isStaff, user } = useAuth();
  const [activeTab, setActiveTab] = useState('equipment');
  const [equipment, setEquipment] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [newEquipment, setNewEquipment] = useState({
    name: '',
    category: '',
    description: '',
    location: '',
    quantity: 1
  });

  const [newUser, setNewUser] = useState({
    username: '',
    email: '',
    password: '',
    role: 'student',
    name: ''
  });

  const categories = ['Laptop', 'Projector', 'Camera', 'Audio Equipment', 'Science Equipment', 'Sports Equipment', 'Other'];

  useEffect(() => {
    if (isAdmin() || isStaff()) {
      fetchData();
    }
  }, [isAdmin, isStaff]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [equipmentData, usersData] = await Promise.all([
        equipmentAPI.getAll(),
        usersAPI.getAll().catch(() => [])
      ]);
      setEquipment(equipmentData);
      setUsers(usersData);
    } catch (err) {
      setError('Failed to load admin data');
      console.error('Admin data fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddEquipment = async (e) => {
    e.preventDefault();
    try {
      await equipmentAPI.create(newEquipment);
      setNewEquipment({
        name: '',
        category: '',
        description: '',
        location: '',
        quantity: 1
      });
      fetchData();
    } catch (err) {
      alert('Failed to add equipment: ' + err.message);
    }
  };

  const handleDeleteEquipment = async (id) => {
    if (window.confirm('Are you sure you want to delete this equipment?')) {
      try {
        await equipmentAPI.delete(id);
        fetchData();
      } catch (err) {
        alert('Failed to delete equipment: ' + err.message);
      }
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await usersAPI.create(newUser);
      setNewUser({
        username: '',
        email: '',
        password: '',
        role: 'student',
        name: ''
      });
      fetchData();
      alert('User created successfully!');
    } catch (err) {
      alert('Failed to add user: ' + err.message);
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await usersAPI.delete(id);
        fetchData();
        alert('User deleted successfully!');
      } catch (err) {
        alert('Failed to delete user: ' + err.message);
      }
    }
  };

  // Get available roles based on current user's role
  const getAvailableRoles = () => {
    if (isAdmin()) {
      return ['admin', 'staff', 'student'];
    } else if (isStaff()) {
      return ['student'];
    }
    return [];
  };

  if (!isAdmin() && !isStaff()) {
    return (
      <div className="text-center py-5">
        <i className="fas fa-ban fa-3x text-danger mb-3"></i>
        <h3>Access Denied</h3>
        <p>You don't have permission to access the admin panel.</p>
      </div>
    );
  }

  if (loading) {
    return <LoadingSpinner message="Loading admin panel..." />;
  }

  return (
    <div className="main-content">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Admin Panel</h1>
          <p className="text-muted">Manage equipment and users</p>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger mb-4">
          <i className="fas fa-exclamation-circle me-2"></i>
          {error}
        </div>
      )}

      {/* Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'equipment' ? 'active' : ''}`}
            onClick={() => setActiveTab('equipment')}
          >
            <i className="fas fa-tools me-2"></i>
            Equipment Management
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            <i className="fas fa-users me-2"></i>
            User Management
          </button>
        </li>
      </ul>

      {/* Equipment Management Tab */}
      {activeTab === 'equipment' && (
        <div>
          <div className="row mb-4">
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0">Add New Equipment</h5>
                </div>
                <div className="card-body">
                  <form onSubmit={handleAddEquipment}>
                    <div className="mb-3">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Equipment Name"
                        value={newEquipment.name}
                        onChange={(e) => setNewEquipment({...newEquipment, name: e.target.value})}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <select
                        className="form-select"
                        value={newEquipment.category}
                        onChange={(e) => setNewEquipment({...newEquipment, category: e.target.value})}
                        required
                      >
                        <option value="">Select Category</option>
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div className="mb-3">
                      <textarea
                        className="form-control"
                        placeholder="Description"
                        rows="3"
                        value={newEquipment.description}
                        onChange={(e) => setNewEquipment({...newEquipment, description: e.target.value})}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Location"
                        value={newEquipment.location}
                        onChange={(e) => setNewEquipment({...newEquipment, location: e.target.value})}
                      />
                    </div>
                    <div className="mb-3">
                      <input
                        type="number"
                        className="form-control"
                        placeholder="Total Quantity"
                        value={newEquipment.quantity}
                        onChange={(e) => setNewEquipment({...newEquipment, quantity: parseInt(e.target.value) || 1})}
                        min="1"
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-primary">
                      <i className="fas fa-plus me-2"></i>Add Equipment
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Equipment List</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th>Location</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {equipment.map(item => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>{item.category}</td>
                        <td>
                          <span className={`badge ${
                            item.status === 'available' ? 'bg-success' :
                            item.status === 'borrowed' ? 'bg-warning' :
                            item.status === 'maintenance' ? 'bg-danger' : 'bg-info'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td>{item.location}</td>
                        <td>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDeleteEquipment(item.id)}
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* User Management Tab */}
      {activeTab === 'users' && (
        <div>
          <div className="row mb-4">
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0">
                    Add New User
                    {isStaff() && !isAdmin() && (
                      <small className="text-muted ms-2">(Students only)</small>
                    )}
                  </h5>
                </div>
                <div className="card-body">
                  <form onSubmit={handleAddUser}>
                    <div className="mb-3">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Full Name"
                        value={newUser.name}
                        onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Username"
                        value={newUser.username}
                        onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Email"
                        value={newUser.email}
                        onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <input
                        type="password"
                        className="form-control"
                        placeholder="Password"
                        value={newUser.password}
                        onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                        required
                        minLength="6"
                      />
                    </div>
                    <div className="mb-3">
                      <select
                        className="form-select"
                        value={newUser.role}
                        onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                        required
                      >
                        {getAvailableRoles().map(role => (
                          <option key={role} value={role}>
                            {role.charAt(0).toUpperCase() + role.slice(1)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button type="submit" className="btn btn-primary">
                      <i className="fas fa-user-plus me-2"></i>Add User
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">User List ({users.length} users)</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Username</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Created</th>
                      {isAdmin() && <th>Actions</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(userItem => (
                      <tr key={userItem.id}>
                        <td>{userItem.name || 'N/A'}</td>
                        <td>{userItem.username}</td>
                        <td>{userItem.email || 'N/A'}</td>
                        <td>
                          <span className={`badge ${
                            userItem.role === 'admin' ? 'bg-danger' :
                            userItem.role === 'staff' ? 'bg-warning' : 'bg-info'
                          }`}>
                            {userItem.role}
                          </span>
                        </td>
                        <td>{userItem.createdAt ? new Date(userItem.createdAt).toLocaleDateString() : 'N/A'}</td>
                        {isAdmin() && (
                          <td>
                            {userItem.id !== user.id && ( // Don't allow deleting self
                              <button
                                className="btn btn-danger btn-sm"
                                onClick={() => handleDeleteUser(userItem.id)}
                                title="Delete User"
                              >
                                <i className="fas fa-trash"></i>
                              </button>
                            )}
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
