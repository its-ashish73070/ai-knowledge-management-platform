
import React, { useEffect, useState } from 'react'
import './App.css'
import Welcome from './components/Welcome'
import Sidebar from './components/Sidebar'
import Documents from './components/Documents'
import Chat from './components/Chat'
import Settings from './components/Settings'
import { saveDocument, deleteDocument } from './utils/storage'


const App = () => {
  const [activePage, setActivePage] = useState('Dashboard')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const [documents, setDocuments] = useState<
    { id: number; name: string; size: number }[]
  >(() => {
    try {
      const savedDocuments = localStorage.getItem('documents')

      if (savedDocuments) {
        const parsedDocuments = JSON.parse(savedDocuments)

        if (Array.isArray(parsedDocuments)) {
          return parsedDocuments
        }
      }
    } catch (error) {
      console.error('Error loading documents:', error)
      localStorage.removeItem('documents')
    }

    return []
  })

  useEffect(() => {
    localStorage.setItem('documents', JSON.stringify(documents))
  }, [documents])

const handleUpload = async () => {
    if (!selectedFile) {
        alert('Please select a document first.')
        return
    }

    const newDocument = {
        id: Date.now(),
        name: selectedFile.name,
        size: selectedFile.size
    }

    try {
        await saveDocument(newDocument.id, selectedFile)

        setDocuments([...documents, newDocument])
        setSelectedFile(null)

        alert('Document uploaded successfully!')
    } catch (error) {
        console.error('Error uploading document:', error)
        alert('Document upload failed. Please try again.')
    }
}

const handleDeleteDocument = async (id: number) => {
    try {
        await deleteDocument(id)

        setDocuments((previousDocuments) =>
            previousDocuments.filter((doc) => doc.id !== id)
        )
    } catch (error) {
        console.error('Error deleting document:', error)
        alert('Could not delete the document. Please try again.')
    }
}

  return (
    <div className="app">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <div className="main-content">
        <h1>{activePage}</h1>

        {activePage === 'Dashboard' && (
          <>
            <Welcome name="Ashish" />

            <div className="document-card">
              <div className="upload-section">
                <h2>Upload Documents</h2>

                <p>
                  Upload your PDF and documents to your knowledge base.
                </p>

                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={(event) => {
                    const file = event.target.files?.[0] || null

                    if (!file) {
                      setSelectedFile(null)
                      return
                    }

                    const allowedTypes = [
                      'application/pdf',
                      'application/msword',
                      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                      'text/plain'
                    ]

                    if (!allowedTypes.includes(file.type)) {
                      alert('Please select a PDF, DOC, DOCX or TXT file.')
                      event.target.value = ''
                      setSelectedFile(null)
                      return
                    }

                    if (file.size > 10 * 1024 * 1024) {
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
                    <p>
                      File Size: {(selectedFile.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                )}

                <button onClick={handleUpload}>
                  Upload Document
                </button>
              </div>

              <h3>Total Documents</h3>
              <h1>{documents.length}</h1>
              <p>Documents added to your platform</p>
            </div>
          </>
        )}

        {activePage === 'My Documents' && (
          <Documents
            documents={documents}
            onDelete={handleDeleteDocument}
          />
        )}

        {activePage === 'AI Assistant' && (
          <Chat />
        )}

        {activePage === 'Settings' && (
          <Settings />
        )}
      </div>
    </div>
  )
}

export default App
