import React, { useState } from 'react'
import './App.css'
import Welcome from './components/Welcome'
import Sidebar from './components/Sidebar'

const App = () => {
  // const [message, setMessage] = useState('Welcome to my first React project!')
  const [count, setCount] = useState(0)
  const [activePage, setActivePage] = useState('Dashboard')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  // const handleClick = () => {
  //   setMessage('Your AI Knowledge Platform is starting!')
  // }

  const handleAddDocument = () => {
    setCount(count + 1)
  }

  const handleUpload = () => {
  if (!selectedFile) {
    alert('Please select a document first.')
    return
  }

  alert(`${selectedFile.name} is ready for upload!`)
}

  return (
    <div className="app">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />
      <div className='main-content'>

        {/* <h1>AI Knowledge Management Platform</h1> */}
        <h1>{activePage}</h1>

        <Welcome name="Ashish" />

        {/* <p>{message}</p> */}
        <h2>My Documents: {count}</h2>
        <div className="document-card">

          <div className="upload-section">
            <h2>Upload Documents</h2>

            <p>Upload your PDF and documents to your knowledge base.</p>

            <input
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={(event) => {
                const file = event.target.files?.[0] || null

                if(!file){
                  setSelectedFile(null)
                  return
                }

                const allowedTypes = [
                  'application/pdf',
                  'application/msword',
                  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                  'text/plain'
                ]

                if(!allowedTypes.includes(file.type)){
                  alert('Please select a PDF , DOC , DOCX or TXT file.')
                  event.target.value = ''
                  setSelectedFile(null)
                  return
                }

                if(file.size > 10*1024*1024){
                  alert('File size must be less than 10 MB.')
                  event.target.value = ''
                  setSelectedFile(null)
                  return
                }
                setSelectedFile(file)
              }}
            />

              {selectedFile && (
                <div>
                  <p>Selected File: {selectedFile.name}</p>
                  <p>File Size: {(selectedFile.size/1024).toFixed(2)}KB</p>
                </div>
              )}

            <button onClick={handleUpload}>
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