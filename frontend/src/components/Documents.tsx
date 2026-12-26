
import React from 'react'

type Document = {
  id: number
  name: string
  size: number
}

type DocumentsProps = {
  documents: Document[]
  onDelete: (id: number) => void
}

const Documents = ({ documents, onDelete }: DocumentsProps) => {
  return (
    <div className="documents-page">
      <h2>My Documents</h2>

      {documents.length === 0 ? (
        <p>No documents uploaded yet.</p>
      ) : (
        documents.map((doc) => (
          <div className="document-item" key={doc.id}>
            <div>
              <h3>{doc.name}</h3>
              <p>{(doc.size / 1024).toFixed(2)} KB</p>
            </div>

            <button onClick={() => onDelete(doc.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  )
}

export default Documents
