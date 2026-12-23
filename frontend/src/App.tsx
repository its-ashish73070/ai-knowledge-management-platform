import React, { useState } from 'react'
import './App.css'
import Welcome from './components/Welcome'
import Sidebar from './components/Sidebar'

const App = () => {
  // const [message, setMessage] = useState('Welcome to my first React project!')
  const [count, setCount] = useState(0)

  // const handleClick = () => {
  //   setMessage('Your AI Knowledge Platform is starting!')
  // }

  const handleAddDocument = () => {
    setCount(count + 1)
  }

  return (
    <div className="app">
      <Sidebar />
      <div className='main-content'>

        <h1>AI Knowledge Management Platform</h1>

        <Welcome name="Ashish" />

        {/* <p>{message}</p> */}
        <h2>My Documents: {count}</h2>
        <div className="document-card">

          <div className="upload-section">
            <h2>Upload Documents</h2>

            <p>Upload your PDF and documents to your knowledge base.</p>

            <input type="file" accept=".pdf,.doc,.docx,.txt" />

            <button>
              Upload Document
            </button>
          </div>

          <h3>Total Documents</h3>
          <h1>{count}</h1>
          <p>Documents uploaded to your platform</p>
        </div>

        {/* <button onClick={handleClick}>
        Get Started
        </button> */}
        <button onClick={handleAddDocument}>
          Add Document
        </button>
      </div>
    </div>
  )
}

export default App