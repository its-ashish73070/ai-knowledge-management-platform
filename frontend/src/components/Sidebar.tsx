
import React from 'react'

type SidebarProps = {
  activePage: string
  onNavigate: (page: string) => void
}


const Sidebar = ({ activePage, onNavigate }: SidebarProps) => {

  const menuItems = [
    'Dashboard',
    'My Documents',
    'AI Assistant',
    'Settings'
  ]

  return (
    <div className="sidebar">
      <h2>Knowledge AI</h2>

      <nav>
        {menuItems.map((item) => (
          <p
            key={item}
            className={activePage === item ? 'active' : ''}
            onClick={() => onNavigate(item)}
          >
            {item}
          </p>
        ))}
      </nav>
    </div>
  )
}

export default Sidebar
