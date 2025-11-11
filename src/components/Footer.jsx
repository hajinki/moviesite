// src/components/Footer.jsx

import React from 'react'

const Footer = () => {
  return (
    <footer className="app-footer">
      <p>&copy; {new Date().getFullYear()} React Cinema. All rights reserved</p>
      <p>Developed for Learning Purposes</p>
    </footer>
  )
}

export default Footer;