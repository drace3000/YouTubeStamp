import { useState, useEffect } from 'react';
import { 
  addCallSign, 
  getAllCallSigns, 
  updateCallSign, 
  deleteCallSign 
} from '../services/callSignsService';
import './CallSignsManager.css';

function CallSignsManager() {
  const [callSigns, setCallSigns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({
    CallSign: '',
    FirstName: '',
    LastName: ''
  });

  useEffect(() => {
    loadCallSigns();
  }, []);

  const loadCallSigns = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllCallSigns();
      setCallSigns(data);
    } catch (err) {
      setError('Failed to load CallSigns: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (editingId) {
        await updateCallSign(editingId, formData);
        setEditingId(null);
      } else {
        await addCallSign(formData);
      }
      
      setFormData({ CallSign: '', FirstName: '', LastName: '' });
      await loadCallSigns();
    } catch (err) {
      setError('Failed to save CallSign: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (callSign) => {
    setFormData({
      CallSign: callSign.CallSign,
      FirstName: callSign.FirstName,
      LastName: callSign.LastName
    });
    setEditingId(callSign.id);
  };

  const handleCancel = () => {
    setFormData({ CallSign: '', FirstName: '', LastName: '' });
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this CallSign?')) {
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await deleteCallSign(id);
      await loadCallSigns();
    } catch (err) {
      setError('Failed to delete CallSign: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="call-signs-manager">
      <h2>CallSigns Management</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit} className="call-sign-form">
        <div className="form-group">
          <label htmlFor="CallSign">CallSign:</label>
          <input
            type="text"
            id="CallSign"
            name="CallSign"
            value={formData.CallSign}
            onChange={handleInputChange}
            required
            placeholder="Enter CallSign"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="FirstName">First Name:</label>
          <input
            type="text"
            id="FirstName"
            name="FirstName"
            value={formData.FirstName}
            onChange={handleInputChange}
            required
            placeholder="Enter First Name"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="LastName">Last Name:</label>
          <input
            type="text"
            id="LastName"
            name="LastName"
            value={formData.LastName}
            onChange={handleInputChange}
            required
            placeholder="Enter Last Name"
          />
        </div>
        
        <div className="form-actions">
          <button type="submit" disabled={loading}>
            {editingId ? 'Update' : 'Add'} CallSign
          </button>
          {editingId && (
            <button type="button" onClick={handleCancel} disabled={loading}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="call-signs-list">
        <h3>CallSigns List ({callSigns.length})</h3>
        
        {loading && callSigns.length === 0 && <div>Loading...</div>}
        
        {callSigns.length === 0 && !loading && (
          <div className="empty-state">No CallSigns found. Add one above!</div>
        )}
        
        {callSigns.length > 0 && (
          <table className="call-signs-table">
            <thead>
              <tr>
                <th>CallSign</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {callSigns.map((callSign) => (
                <tr key={callSign.id}>
                  <td>{callSign.CallSign}</td>
                  <td>{callSign.FirstName}</td>
                  <td>{callSign.LastName}</td>
                  <td className="actions">
                    <button 
                      onClick={() => handleEdit(callSign)}
                      disabled={loading}
                      className="edit-btn"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(callSign.id)}
                      disabled={loading}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default CallSignsManager;

