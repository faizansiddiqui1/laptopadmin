import React from 'react';
import akamifyLogo from '../public/images/akamify.png';

const DeveloperInfo: React.FC = () => {
  const containerStyle: React.CSSProperties = {
    height: '100vh',
    maxWidth: '800px',
    width: '100%',
    margin: '0 auto',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif'

  };

  const headingStyle: React.CSSProperties = {
    color: '#333',
    marginBottom: '20px'
  };

  const iconStyle: React.CSSProperties = {
    fontSize: '2em',
    margin: '0 15px',
    cursor: 'pointer',
    color: '#333'
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
    marginTop: '20px',
    transition: 'background-color 0.3s'
  };

  const contactInfoStyle: React.CSSProperties = {
    margin: '20px 0',
    lineHeight: '1.6'
  };

  const handleContactClick = () => {
    window.location.href = 'mailto:faizansiddiqui7317@gmail.com';
  };

  return (
    <div style={containerStyle}>
        <img src={akamifyLogo} alt="Akamify Logo" style={{ width: '150px', marginBottom: '20px' }} />
      <h1 style={headingStyle}>AKAMIFY</h1>
      <h2 style={headingStyle}>Developer Information</h2>

      <div>
        {/* Contact Icons */}
        <a href="tel:+917317322775" style={{ textDecoration: 'none' }}>
          <span role="img" aria-label="Phone" style={iconStyle}>
            📞
          </span>
        </a>
        <a href="mailto:faizansiddiqui7317@gmail.com" style={{ textDecoration: 'none' }}>
          <span role="img" aria-label="Email" style={iconStyle}>
            📧
          </span>
        </a>
      </div>

      <div style={contactInfoStyle}>
        {/* Contact Information */}
        <p><strong>Phone:</strong> +91 73173 22775</p>
        <p><strong>Email:</strong> faizansiddiqui7317@gmail.com</p>
      </div>

      <button 
        style={buttonStyle} 
        onClick={handleContactClick}
        onMouseOver={(e) => {
          const target = e.target as HTMLButtonElement;
          target.style.backgroundColor = '#0056b3';
        }}
        onMouseOut={(e) => {
          const target = e.target as HTMLButtonElement;
          target.style.backgroundColor = '#007bff';
        }}
      >
        Contact Me
      </button>

      {/* Additional Text */}
      <p style={{ marginTop: '30px', color: '#555' }}>
        Contact for any bugs or if you need a website, Android/iOS app, or any digital services. Thank you!
      </p>
    </div>
  );
};

export default DeveloperInfo;
