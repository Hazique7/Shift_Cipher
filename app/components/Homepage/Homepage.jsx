'use client'; 
import React from 'react'
import  './homepage.css'
import Link from 'next/link'
const Homepage = () => {
  return (
    <div className='homepage'>
      <h1>Shift Cipher</h1>
      <h6>converting normal text to cipher text using ceaser shift.</h6>
      <div className='Buttons'>
        <Link href="/components/Encrypt"><button>Encrypt</button></Link>
        <Link href="/components/Decrypt"><button>Decrypt</button></Link>
        
      </div>
    </div>
  )
}

export default Homepage
