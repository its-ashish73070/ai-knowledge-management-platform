const DB_NAME = 'KnowledgePlatform'

const openDB = (): Promise<IDBDatabase> => {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1)

        request.onupgradeneeded = () => {
            const db = request.result

            db.createObjectStore('documents', {
                keyPath: 'id'
            })
        }

        request.onsuccess = () => {
            resolve(request.result)
        }

        request.onerror = () => {
            reject(request.error)
        }
    })
}

export const saveDocument = async (id: number, file: File): Promise<void> => {
    const db = await openDB()

    const transaction = db.transaction('documents', 'readwrite')

    const store = transaction.objectStore('documents')

    store.put({
        id,
        name: file.name,
        file,
        type: file.type,
        size: file.size
    })

    await new Promise<void>((resolve, reject) => {
        transaction.oncomplete = () => {
            resolve()
        }

        transaction.onerror = () => {
            reject(transaction.error)
        }

        transaction.onabort = () => {
            reject(transaction.error ?? new Error('Transaction aborted'))
        }
    })
}

export const getDocument = async (id: number): Promise<File | null> => {
    const db = await openDB()

    const transaction = db.transaction('documents', 'readonly')

    const store = transaction.objectStore('documents')

    const request = store.get(id)

    return new Promise((resolve, reject) => {
        request.onsuccess = () => {
            const document = request.result

            if (document) {
                resolve(document.file)
            } else {
                resolve(null)
            }
        }

        request.onerror = () => {
            reject(request.error)
        }
    })
}

export const deleteDocument = async (id: number): Promise<void> => {
    const db = await openDB()

    const transaction = db.transaction('documents', 'readwrite')

    const store = transaction.objectStore('documents')

    store.delete(id)

    await new Promise<void>((resolve, reject) => {
        transaction.oncomplete = () => {
            resolve()
        }

        transaction.onerror = () => {
            reject(transaction.error)
        }

        transaction.onabort = () => {
            reject(transaction.error ?? new Error('Transaction aborted'))
        }
    })
}