import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('InfoLogik xatosi:', error, errorInfo);
  }

  handleResetStorage = () => {
    try {
      localStorage.removeItem('infologik_user_data');
      localStorage.removeItem('infologik_registered_users');
      localStorage.removeItem('infologik_admin_auth');
      localStorage.removeItem('infologik_site_config');
      localStorage.removeItem('infologik_creator_info');
    } catch (e) {}
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0b0f19',
          color: '#f8fafc',
          padding: '1.5rem',
          fontFamily: 'Inter, system-ui, sans-serif'
        }}>
          <div style={{
            maxWidth: '480px',
            width: '100%',
            background: 'rgba(30, 41, 59, 0.9)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '20px',
            padding: '2rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>⚠️</div>
            <h2 style={{ marginBottom: '0.6rem', fontSize: '1.4rem' }}>
              Sahifani yuklashda xatolik yuz berdi
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem', marginBottom: '1.25rem', lineHeight: 1.5 }}>
              Brauzerda saqlangan eski ma'lumotlar tufayli xatolik chiqdi. Quyidagi tugma orqali sahifani tiklashingiz mumkin.
            </p>
            {this.state.error && (
              <pre style={{
                background: 'rgba(0,0,0,0.35)',
                padding: '0.75rem',
                borderRadius: '10px',
                fontSize: '0.78rem',
                color: '#fca5a5',
                overflowX: 'auto',
                marginBottom: '1.25rem',
                textAlign: 'left'
              }}>
                {this.state.error.message || String(this.state.error)}
              </pre>
            )}
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                onClick={() => window.location.reload()}
                style={{
                  background: '#6366f1',
                  color: '#fff',
                  border: 'none',
                  padding: '0.75rem 1.3rem',
                  borderRadius: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                🔄 Qayta yuklash
              </button>
              <button
                onClick={this.handleResetStorage}
                style={{
                  background: 'rgba(239, 68, 68, 0.18)',
                  color: '#fca5a5',
                  border: '1px solid rgba(239, 68, 68, 0.45)',
                  padding: '0.75rem 1.3rem',
                  borderRadius: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                🧹 Ma'lumotlarni tozalab tiklash
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
