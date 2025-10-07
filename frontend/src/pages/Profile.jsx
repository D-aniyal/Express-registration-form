import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getProfile, deleteAccount } from '../services/api';
import { useAuth } from '../context/AuthContext';

function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await getProfile();
      if (response.success) {
        setProfile(response.profile);
      }
    } catch (err) {
      setError(err.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    try {
      const response = await deleteAccount();
      if (response.success) {
        await logout();
        navigate('/');
      }
    } catch (err) {
      setError(err.message || 'Failed to delete account');
    }
  };

  if (loading) {
    return <div className="loading">Loading profile...</div>;
  }

  if (error && !profile) {
    return (
      <div className="page">
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  const getInitials = () => {
    if (profile?.firstName && profile?.lastName) {
      return `${profile.firstName[0]}${profile.lastName[0]}`.toUpperCase();
    }
    return user?.email?.[0]?.toUpperCase() || '?';
  };

  const getFullName = () => {
    if (profile?.firstName || profile?.lastName) {
      return `${profile.firstName || ''} ${profile.lastName || ''}`.trim();
    }
    return 'No name set';
  };

  return (
    <div className="page">
      <div className="card">
        <div className="profile-header">
          <div className="profile-avatar">
            {getInitials()}
          </div>
          <div className="profile-info">
            <h1 className="profile-name">{getFullName()}</h1>
            <p className="profile-email">{user?.email}</p>
          </div>
        </div>

        {error && (
          <div className="alert alert-error" style={{ marginTop: '1rem' }}>
            {error}
          </div>
        )}

        <div className="profile-details">
          <div className="profile-field">
            <div className="profile-field-label">First Name</div>
            <div className="profile-field-value">
              {profile?.firstName || 'Not set'}
            </div>
          </div>

          <div className="profile-field">
            <div className="profile-field-label">Last Name</div>
            <div className="profile-field-value">
              {profile?.lastName || 'Not set'}
            </div>
          </div>

          <div className="profile-field">
            <div className="profile-field-label">Bio</div>
            <div className="profile-field-value">
              {profile?.bio || 'No bio added yet'}
            </div>
          </div>

          <div className="profile-field">
            <div className="profile-field-label">Age</div>
            <div className="profile-field-value">
              {profile?.age || 'Not set'}
            </div>
          </div>

          <div className="profile-field">
            <div className="profile-field-label">Location</div>
            <div className="profile-field-value">
              {profile?.location || 'Not set'}
            </div>
          </div>

          <div className="profile-field">
            <div className="profile-field-label">Member Since</div>
            <div className="profile-field-value">
              {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : 'Unknown'}
            </div>
          </div>

          <div className="profile-field">
            <div className="profile-field-label">Last Updated</div>
            <div className="profile-field-value">
              {profile?.updatedAt ? new Date(profile.updatedAt).toLocaleDateString() : 'Never'}
            </div>
          </div>
        </div>

        <div className="profile-actions">
          <Link to="/profile/edit" className="btn btn-primary">
            Edit Profile
          </Link>
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="btn btn-danger"
          >
            Delete Account
          </button>
        </div>

        {showDeleteConfirm && (
          <div style={{
            marginTop: '2rem',
            padding: '1.5rem',
            backgroundColor: '#fee2e2',
            borderRadius: '0.5rem',
            border: '1px solid #fca5a5'
          }}>
            <h3 style={{ marginBottom: '1rem', color: '#991b1b' }}>
              ⚠️ Confirm Account Deletion
            </h3>
            <p style={{ marginBottom: '1rem', color: '#991b1b' }}>
              This action cannot be undone. All your data will be permanently deleted.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                onClick={handleDeleteAccount}
                className="btn btn-danger"
              >
                Yes, Delete My Account
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;

