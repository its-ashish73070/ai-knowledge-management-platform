import React from 'react'

const Welcome = (props: { name: string }) => {
  return (
    <div>
      <h2>Welcome to AI Knowledge Platform</h2>
      <p>Hello, {props.name}!</p>
      <p>Your personal AI-powered knowledge assistant.</p>
    </div>
  )
}

export default Welcome