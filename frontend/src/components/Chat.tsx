
import React, { useState } from 'react'

type Message = {
  id: number
  text: string
  sender: 'user' | 'ai'
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')

  const handleSendMessage = () => {
    if (!input.trim()) {
      return
    }

    const newMessage: Message = {
      id: Date.now(),
      text: input,
      sender: 'user'
    }

    const aiResponse: Message = {
        id:Date.now(),
        text: 'Hello! I am your AI Assistant. How can I help you today?',
        sender:'ai'
    }

    setMessages([...messages, newMessage, aiResponse])
    setInput('')
  }

  return (
    <div className="chat-page">
      <h2>AI Assistant</h2>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <p>Welcome! Ask me anything about your documents.</p>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`message ${message.sender}`}
            >
              <p>{message.text}</p>
            </div>
          ))
        )}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              handleSendMessage()
            }
          }}
        />

        <button onClick={handleSendMessage}>
          Send
        </button>
      </div>
    </div>
  )
}

export default Chat
