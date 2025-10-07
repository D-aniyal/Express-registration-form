import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Home() {
  const { user } = useAuth();

  return (
    <div className="page-wide">
      <div className="home-hero">
        <h1 className="home-title">User Profile Manager</h1>
        <p className="home-subtitle">
          A full-stack application demonstrating Express.js concepts
        </p>
        
        {!user && (
          <div className="home-cta">
            <Link to="/register" className="btn btn-primary">
              Get Started
            </Link>
            <Link to="/login" className="btn btn-secondary">
              Login
            </Link>
          </div>
        )}
        
        {user && (
          <div className="home-cta">
            <Link to="/profile" className="btn btn-primary">
              View Profile
            </Link>
          </div>
        )}
      </div>

      <div className="home-features">
        <div className="feature-card">
          <div className="feature-icon">🔐</div>
          <h3 className="feature-title">Secure Authentication</h3>
          <p className="feature-description">
            Password hashing with bcrypt and session-based authentication
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🛣️</div>
          <h3 className="feature-title">Express Router</h3>
          <p className="feature-description">
            Organized route modules for clean and maintainable code
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🔧</div>
          <h3 className="feature-title">Custom Middleware</h3>
          <p className="feature-description">
            Authentication checks, logging, and error handling middleware
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📡</div>
          <h3 className="feature-title">RESTful API</h3>
          <p className="feature-description">
            Complete CRUD operations following REST principles
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">💾</div>
          <h3 className="feature-title">Session Management</h3>
          <p className="feature-description">
            Express-session for maintaining user login state
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">⚛️</div>
          <h3 className="feature-title">React Frontend</h3>
          <p className="feature-description">
            Modern React application with hooks and context API
          </p>
        </div>
      </div>

      <div className="card" style={{ marginTop: '3rem', maxWidth: '800px', margin: '3rem auto' }}>
        <h2 style={{ marginBottom: '1rem' }}>📚 Express.js Concepts Demonstrated</h2>
        <ul style={{ lineHeight: '2', paddingLeft: '1.5rem' }}>
          <li><strong>Express Application Setup</strong> - Creating and configuring an Express app</li>
          <li><strong>Middleware Stack</strong> - Using built-in and third-party middleware</li>
          <li><strong>Express Router</strong> - Organizing routes into separate modules</li>
          <li><strong>RESTful API Design</strong> - Implementing GET, POST, PUT, DELETE endpoints</li>
          <li><strong>Express-Session</strong> - Managing user sessions and authentication</li>
          <li><strong>Custom Middleware</strong> - Creating middleware for auth, logging, and errors</li>
          <li><strong>Password Hashing</strong> - Using bcrypt for secure password storage</li>
          <li><strong>Error Handling</strong> - Centralized error handling middleware</li>
          <li><strong>CORS Configuration</strong> - Enabling cross-origin requests</li>
          <li><strong>Static File Serving</strong> - Serving static assets</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;

