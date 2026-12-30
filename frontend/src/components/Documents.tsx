import React, { useState } from 'react'
import { getDocument } from '../utils/storage'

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
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [previewName, setPreviewName] = useState('')
    const handlePreview = async (id: number, name: string) => {
        try {
            const file = await getDocument(id)

            if (!file) {
                alert('File not found in storage. Please upload it again.')
                return
            }

            const fileUrl = URL.createObjectURL(file)

            setPreviewUrl(fileUrl)
            setPreviewName(name)

        } catch (error) {
            console.error('Error previewing document:', error)
            alert('Could not preview this document.')
        }
    }

    const handleDownload = async (id: number, name: string) => {
        try {
            const file = await getDocument(id)

            if (!file) {
                alert('File not found. Please upload it again.')
                return
            }

            const fileUrl = URL.createObjectURL(file)

            const link = document.createElement('a')
            link.href = fileUrl
            link.download = name

            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)

            URL.revokeObjectURL(fileUrl)

        } catch (error) {
            console.error('Error downloading document:', error)
            alert('Could not download the document.')
        }
    }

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

                        <div className="document-actions">
                            <button onClick={() => handlePreview(doc.id, doc.name)}>
                                Preview
                            </button>

                            <button onClick={() => handleDownload(doc.id, doc.name)}>
                                Download
                            </button>

                            <button onClick={() => onDelete(doc.id)}>
                                Delete
                            </button>
                        </div>
                    </div>
                ))
            )}
            {previewUrl && (
                <div className="preview-modal">
                    <div className="preview-header">
                        <h3>{previewName}</h3>

                        <button
                            onClick={() => {
                                URL.revokeObjectURL(previewUrl)
                                setPreviewUrl(null)
                                setPreviewName('')
                            }}
                        >
                            Close Preview
                        </button>
                    </div>

                    <iframe
                        src={previewUrl}
                        title={previewName}
                        width="100%"
                        height="600px"
                    />
                </div>
            )}
        </div>
    )
}

export default Documents
