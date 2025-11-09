import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { equipmentAPI, requestsAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { EquipmentCard } from '../components/AnimatedCard';
import EquipmentIcons from '../components/EquipmentIcons';

const Equipment = () => {
  const { user, isStaff } = useAuth();
  const [equipment, setEquipment] = useState([]);
  const [filteredEquipment, setFilteredEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [editingEquipment, setEditingEquipment] = useState(null);
  const [requestLoading, setRequestLoading] = useState(false);
  const [editLoading, setEditLoading] = useState(false);

  const categories = ['Laptop', 'Projector', 'Camera', 'Audio Equipment', 'Science Equipment', 'Sports Equipment', 'Other'];

  useEffect(() => {
    fetchEquipment();
  }, []);

  useEffect(() => {
    filterEquipment();
  }, [equipment, searchTerm, categoryFilter, statusFilter]);

  const fetchEquipment = async () => {
    try {
      setLoading(true);
      const data = await equipmentAPI.getAll();
      setEquipment(data);
    } catch (err) {
      setError('Failed to load equipment');
      console.error('Equipment fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterEquipment = () => {
    let filtered = equipment.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !categoryFilter || item.category === categoryFilter;
      const matchesStatus = !statusFilter || item.status === statusFilter;
      
      return matchesSearch && matchesCategory && matchesStatus;
    });
    
    setFilteredEquipment(filtered);
  };

  const handleRequestEquipment = async (equipmentId) => {
    if (!selectedEquipment) return;
    
    setRequestLoading(true);
    try {
      const requestData = {
        equipmentId,
        expectedReturnDate: selectedEquipment.returnDate,
        purpose: selectedEquipment.purpose
      };
      
      await requestsAPI.create(requestData);
      alert('Equipment request submitted successfully!');
      setSelectedEquipment(null);
      fetchEquipment(); // Refresh the list
    } catch (err) {
      alert('Failed to submit request: ' + err.message);
    } finally {
      setRequestLoading(false);
    }
  };

  const handleEditEquipment = async (e) => {
    e.preventDefault();
    if (!editingEquipment) return;
    
    setEditLoading(true);
    try {
      await equipmentAPI.update(editingEquipment.id, {
        name: editingEquipment.name,
        category: editingEquipment.category,
        condition: editingEquipment.condition,
        quantity: parseInt(editingEquipment.quantity),
        description: editingEquipment.description,
        location: editingEquipment.location
      });
      
      alert('Equipment updated successfully!');
      setShowEditModal(false);
      setEditingEquipment(null);
      fetchEquipment(); // Refresh the list
    } catch (err) {
      alert('Failed to update equipment: ' + err.message);
    } finally {
      setEditLoading(false);
    }
  };

  const handleDeleteEquipment = async (equipmentId, equipmentName) => {
    if (!window.confirm(`Are you sure you want to delete "${equipmentName}"? This action cannot be undone.`)) {
      return;
    }
    
    try {
      await equipmentAPI.delete(equipmentId);
      alert('Equipment deleted successfully!');
      fetchEquipment(); // Refresh the list
    } catch (err) {
      alert('Failed to delete equipment: ' + err.message);
    }
  };

  const openEditModal = (item) => {
    setEditingEquipment({
      id: item.id,
      name: item.name,
      category: item.category,
      condition: item.condition,
      quantity: item.quantity,
      description: item.description,
      location: item.location || ''
    });
    setShowEditModal(true);
  };

  const getStatusBadge = (status) => {
    const badges = {
      available: 'bg-success',
      borrowed: 'bg-warning',
      maintenance: 'bg-danger',
      reserved: 'bg-info'
    };
    return badges[status] || 'bg-secondary';
  };

  if (loading) {
    return <LoadingSpinner message="Loading equipment..." />;
  }

  return (
    <div className="main-content">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Equipment Catalog</h1>
          <p className="text-muted">Browse and request school equipment</p>
        </div>
        {isStaff() && (
          <button
            className="btn btn-primary"
            onClick={() => setShowAddModal(true)}
          >
            <i className="fas fa-plus me-2"></i>
            Add Equipment
          </button>
        )}
      </div>

      {error && (
        <div className="alert alert-danger mb-4">
          <i className="fas fa-exclamation-circle me-2"></i>
          {error}
        </div>
      )}

      {/* Search and Filters */}
      <div className="search-container mb-4">
        <div className="row">
          <div className="col-md-6">
            <div className="mb-3">
              <label htmlFor="search" className="form-label">Search Equipment</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="fas fa-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  id="search"
                  placeholder="Search by name or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="mb-3">
              <label htmlFor="category" className="form-label">Category</label>
              <select
                className="form-select"
                id="category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="col-md-3">
            <div className="mb-3">
              <label htmlFor="status" className="form-label">Status</label>
              <select
                className="form-select"
                id="status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="">All Status</option>
                <option value="available">Available</option>
                <option value="borrowed">Borrowed</option>
                <option value="maintenance">Maintenance</option>
                <option value="reserved">Reserved</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Equipment Grid */}
      <div className="row">
        {filteredEquipment.length > 0 ? (
          filteredEquipment.map((item, index) => (
            <div key={item.id} className="col-md-4 mb-4">
              <div className={`card equipment-card-enhanced h-100 ${item.available === 0 ? 'out-of-stock' : ''} ${item.available > 0 && item.available <= 2 ? 'low-stock-warning' : ''}`} style={{animationDelay: `${index * 100}ms`}}>
                <div className="card-body">
                  <div className="equipment-header">
                    <div className="equipment-icon-wrapper">
                      <EquipmentIcons category={item.category} size="2x" color="primary" />
                    </div>
                    <div className="equipment-status">
                      <span className={`badge ${getStatusBadge(item.status)}`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                  
                  <h5 className="card-title mt-3">{item.name}</h5>
                  <h6 className="card-subtitle mb-2 text-muted">{item.category}</h6>
                  <p className="card-text small">{item.description}</p>
                  
                  <div className="equipment-footer">
                    <div className="row small text-muted mb-3">
                      <div className="col-6">
                        <strong>Condition:</strong> {item.condition}
                      </div>
                      <div className="col-6">
                        <strong>Location:</strong> {item.location || 'N/A'}
                      </div>
                    </div>

                    <div className="quantity-info mb-3 text-center">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="text-muted small">Available:</span>
                        <span className={`badge ${item.available > 0 ? 'bg-success' : 'bg-danger'} ms-2`}>
                          {item.available} / {item.quantity}
                        </span>
                      </div>
                      {item.available === 0 && (
                        <div className="alert alert-danger py-1 px-2 mt-2 mb-0" role="alert">
                          <small>
                            <i className="fas fa-exclamation-triangle me-1"></i>
                            <strong>Currently Not Available</strong>
                          </small>
                        </div>
                      )}
                      {item.available > 0 && item.available <= 2 && (
                        <div className="alert alert-warning py-1 px-2 mt-2 mb-0" role="alert">
                          <small>
                            <i className="fas fa-hourglass-half me-1"></i>
                            <strong>Limited Stock</strong>
                          </small>
                        </div>
                      )}
                    </div>

                    <div className="d-flex gap-2">
                      {!isStaff() && (
                        <>
                          {item.available > 0 ? (
                            <button
                              className="btn btn-primary btn-sm flex-fill"
                              data-bs-toggle="modal"
                              data-bs-target="#requestModal"
                              onClick={() => setSelectedEquipment({ ...item, returnDate: '', purpose: '' })}
                            >
                              <i className="fas fa-hand-paper me-1"></i>
                              Request
                            </button>
                          ) : (
                            <button
                              className="btn btn-secondary btn-sm flex-fill"
                              disabled
                            >
                              <i className="fas fa-times me-1"></i>
                              Unavailable
                            </button>
                          )}
                        </>
                      )}
                      {isStaff() && (
                        <>
                          <button 
                            className="btn btn-outline-primary btn-sm flex-fill"
                            onClick={() => openEditModal(item)}
                          >
                            <i className="fas fa-edit me-1"></i>
                            Edit
                          </button>
                          <button 
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleDeleteEquipment(item.id, item.name)}
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12">
            <div className="text-center py-5">
              <i className="fas fa-search fa-3x text-muted mb-3"></i>
              <h5>No equipment found</h5>
              <p className="text-muted">Try adjusting your search criteria or filters.</p>
            </div>
          </div>
        )}
      </div>

      {/* Request Modal */}
      <div className="modal fade" id="requestModal" tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Request Equipment</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
              <div className="modal-body">
              {selectedEquipment && (
                <form onSubmit={(e) => {
                  e.preventDefault();
                  handleRequestEquipment(selectedEquipment.id);
                }}>
                  <div className="mb-3">
                    <label className="form-label">Equipment</label>
                    <p className="form-control-plaintext">
                      <strong>{selectedEquipment.name}</strong> - {selectedEquipment.category}
                    </p>
                    <div className="mt-2">
                      <span className="badge bg-info">
                        Available: {selectedEquipment.available} / {selectedEquipment.quantity}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <label htmlFor="returnDate" className="form-label">Expected Return Date *</label>
                    <input
                      type="date"
                      className="form-control"
                      id="returnDate"
                      value={selectedEquipment.returnDate}
                      onChange={(e) => setSelectedEquipment({
                        ...selectedEquipment,
                        returnDate: e.target.value
                      })}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label htmlFor="purpose" className="form-label">Purpose of Use *</label>
                    <textarea
                      className="form-control"
                      id="purpose"
                      rows="3"
                      placeholder="Please describe how you plan to use this equipment..."
                      value={selectedEquipment.purpose}
                      onChange={(e) => setSelectedEquipment({
                        ...selectedEquipment,
                        purpose: e.target.value
                      })}
                      required
                    />
                  </div>
                  
                  <div className="d-flex gap-2 justify-content-end">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      data-bs-dismiss="modal"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={requestLoading}
                    >
                      {requestLoading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Submitting...
                        </>
                      ) : (
                        'Submit Request'
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Equipment Modal */}
      {showEditModal && (
        <div className="modal fade show" style={{ display: 'block' }} tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Equipment</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setShowEditModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                {editingEquipment && (
                  <form onSubmit={handleEditEquipment}>
                    <div className="mb-3">
                      <label htmlFor="editName" className="form-label">Equipment Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        id="editName"
                        value={editingEquipment.name}
                        onChange={(e) => setEditingEquipment({
                          ...editingEquipment,
                          name: e.target.value
                        })}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="editCategory" className="form-label">Category *</label>
                      <select
                        className="form-select"
                        id="editCategory"
                        value={editingEquipment.category}
                        onChange={(e) => setEditingEquipment({
                          ...editingEquipment,
                          category: e.target.value
                        })}
                        required
                      >
                        <option value="">Select Category</option>
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div className="mb-3">
                      <label htmlFor="editDescription" className="form-label">Description</label>
                      <textarea
                        className="form-control"
                        id="editDescription"
                        rows="3"
                        value={editingEquipment.description}
                        onChange={(e) => setEditingEquipment({
                          ...editingEquipment,
                          description: e.target.value
                        })}
                      />
                    </div>

                    <div className="row">
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label htmlFor="editCondition" className="form-label">Condition *</label>
                          <select
                            className="form-select"
                            id="editCondition"
                            value={editingEquipment.condition}
                            onChange={(e) => setEditingEquipment({
                              ...editingEquipment,
                              condition: e.target.value
                            })}
                            required
                          >
                            <option value="">Select Condition</option>
                            <option value="excellent">Excellent</option>
                            <option value="good">Good</option>
                            <option value="fair">Fair</option>
                            <option value="needs repair">Needs Repair</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label htmlFor="editQuantity" className="form-label">Total Quantity *</label>
                          <input
                            type="number"
                            className="form-control"
                            id="editQuantity"
                            value={editingEquipment.quantity}
                            onChange={(e) => setEditingEquipment({
                              ...editingEquipment,
                              quantity: e.target.value
                            })}
                            min="1"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <label htmlFor="editLocation" className="form-label">Location</label>
                      <input
                        type="text"
                        className="form-control"
                        id="editLocation"
                        value={editingEquipment.location}
                        onChange={(e) => setEditingEquipment({
                          ...editingEquipment,
                          location: e.target.value
                        })}
                        placeholder="e.g., Lab Room 101, Storage A"
                      />
                    </div>

                    <div className="d-flex gap-2 justify-content-end">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setShowEditModal(false)}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={editLoading}
                      >
                        {editLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2"></span>
                            Updating...
                          </>
                        ) : (
                          'Update Equipment'
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      {showEditModal && <div className="modal-backdrop fade show"></div>}
    </div>
  );
};

export default Equipment;
