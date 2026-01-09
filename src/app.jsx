import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import RecommendationForm from "./components/RecommendationForm";
import RecipeList from "./components/RecipeList";
import RecipeDetail from "./components/RecipeDetail";
import Login from "./components/Login";
import Register from "./components/Register";
import Header from "./components/Header";
import { getRecommendations, checkBackendHealth, getMLSystemInfo } from "./services/api";
import "./App.css";

// Interactive Background Component - Food-themed
function InteractiveBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="background-wrapper">
      <div className="grid-overlay"></div>
      <div className="floating-shapes">
        {/* Kitchen-themed floating elements */}
        <div
          className="shape"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          }}
        ></div>
        <div
          className="shape"
          style={{
            transform: `translate(${mousePosition.x * -0.015}px, ${mousePosition.y * -0.01}px)`,
          }}
        ></div>
        <div
          className="shape"
          style={{
            transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.02}px)`,
          }}
        ></div>
      </div>
    </div>
  );
}

function App() {
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [backendStatus, setBackendStatus] = useState(null);
  const [systemInfo, setSystemInfo] = useState(null);

  // Check for saved user session on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (err) {
        console.error('Error parsing saved user:', err);
        localStorage.removeItem('user');
      }
    }

    // Backend ve ML sistem durumu kontrolü
    checkSystemHealth();

    // Periyodik sistem durumu kontrolü (her 30 saniyede bir)
    const healthCheckInterval = setInterval(checkSystemHealth, 30000);

    return () => clearInterval(healthCheckInterval);
  }, []);

  const checkSystemHealth = async () => {
    try {
      const isHealthy = await checkBackendHealth();
      setBackendStatus(isHealthy);

      if (isHealthy) {
        // Backend çalışıyorsa ML sistem bilgilerini al
        const mlInfo = await getMLSystemInfo();
        setSystemInfo(mlInfo);
      } else {
        setSystemInfo(null);
      }
    } catch (error) {
      console.error('System health check failed:', error);
      setBackendStatus(false);
      setSystemInfo(null);
    }
  };

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleRegister = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setRecipes([]);
    setError("");
  };

  const handleRecommend = async (request) => {
    try {
      setError("");
      setLoading(true);

      // Sistem durumunu kontrol et
      await checkSystemHealth();

      if (!backendStatus) {
        throw new Error("Backend service is not running. Please contact the system administrator.");
      }

      const response = await getRecommendations(request);

      // Backend'den gelen veriyi kontrol et
      if (response && response.data && Array.isArray(response.data)) {
        setRecipes(response.data);

        // Sistem bilgilerini güncelle (response'da varsa)
        if (response.system_info) {
          setSystemInfo(prev => ({
            ...prev,
            ...response.system_info
          }));
        }
      } else {
        console.warn('Unexpected response format:', response);
        setRecipes([]);
        setError("Data received in unexpected format. Please try again.");
      }

    } catch (err) {
      console.error('API Error:', err);
      setError(err.message || "An error occurred. Please try again.");
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  // System status component
  const SystemStatus = () => {
    if (!systemInfo) return null;

    const getStatusColor = (mode) => {
      switch (mode) {
        case 'FULL_DATASET': return '#16a34a'; // Green
        case 'FALLBACK_DATASET': return '#f59e0b'; // Yellow
        case 'DEMO': return '#ea580c'; // Orange
        default: return '#6b7280'; // Gray
      }
    };

    const getStatusText = (mode) => {
      switch (mode) {
        case 'FULL_DATASET': return 'Full Dataset';
        case 'FALLBACK_DATASET': return 'Fallback Dataset';
        case 'DEMO': return 'Demo Mode';
        default: return 'Unknown';
      }
    };

    return (
      <div className="system-status">
        <div className="status-item">
          <span className="status-label">System Status:</span>
          <span
            className="status-badge"
            style={{ backgroundColor: getStatusColor(systemInfo.mode) }}
          >
            {getStatusText(systemInfo.mode)}
          </span>
        </div>
        <div className="status-item">
          <span className="status-label">Recipe Count:</span>
          <span className="status-value">{systemInfo.total_recipes || systemInfo.recipe_count || 0}</span>
        </div>
        {systemInfo.mode === 'DEMO' && (
          <div className="demo-notice">
            📝 Running in demo mode. Full dataset will be loaded later.
          </div>
        )}
      </div>
    );
  };

  // Authentication pages
  if (!user) {
    return (
      <>
        <InteractiveBackground />
        <Router>
          <div className="auth-app">
            <Routes>
              <Route path="/login" element={<Login onLogin={handleLogin} />} />
              <Route path="/register" element={<Register onRegister={handleRegister} />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </div>
        </Router>
      </>
    );
  }

  // Main application
  return (
    <>
      <InteractiveBackground />
      <Router>
        <div className="app-container">
          <Header user={user} onLogout={handleLogout} />

          {/* Backend durumu göstergesi */}
          {backendStatus === false && (
            <div className="backend-status-warning">
              <span style={{ marginRight: '0.5rem' }}>⚠️</span>
              Backend servisi ile bağlantı kurulamadı. Lütfen backend'in localhost:8080'de çalıştığından emin olun.
            </div>
          )}

          {/* Sistem durumu bilgisi */}
          {backendStatus && systemInfo && (
            <SystemStatus />
          )}

          <Routes>
            <Route path="/recipe/:recipeId" element={
              <main className="main-content">
                <RecipeDetail />
              </main>
            } />
            <Route path="*" element={
              <main className="main-content">
                <div className="content-wrapper">
                  <div className="form-section">
                    <RecommendationForm
                      onSubmit={handleRecommend}
                      loading={loading}
                      systemInfo={systemInfo}
                    />
                    {error && (
                      <div className="error-message">
                        <span style={{ marginRight: '0.5rem' }}>⚠️</span>
                        {error}
                        {backendStatus === false && (
                          <div style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>
                            <strong>Troubleshooting:</strong>
                            <ul style={{ marginTop: '0.25rem', paddingLeft: '1rem' }}>
                              <li>Check if the Java backend is running</li>
                              <li>Check if the Python ML service is running</li>
                              <li>Verify http://localhost:8080 is accessible</li>
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="results-section">
                    <RecipeList
                      recipes={recipes}
                      loading={loading}
                      systemInfo={systemInfo}
                    />
                  </div>
                </div>
              </main>
            } />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;