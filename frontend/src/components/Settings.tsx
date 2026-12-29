
import React, { useEffect, useState } from 'react'

type UserSettings = {
    name: string
    email: string
    notifications: boolean
}

const Settings = () => {
    const [name, setName] = useState('Ashish')
    const [email, setEmail] = useState('ashishgupta73070@gmail.com')
    const [notifications, setNotifications] = useState(true)

    useEffect(() => {
        try {
            const savedSettings = localStorage.getItem('userSettings')

            if (savedSettings) {
                const parsedSettings = JSON.parse(savedSettings)

                if (
                    typeof parsedSettings.name === 'string' &&
                    typeof parsedSettings.email === 'string' &&
                    typeof parsedSettings.notifications === 'boolean'
                ) {
                    setName(parsedSettings.name)
                    setEmail(parsedSettings.email)
                    setNotifications(parsedSettings.notifications)
                }
            }
        } catch (error) {
            console.error('Error loading settings:', error)
            localStorage.removeItem('userSettings')
        }
    }, [])


    const handleSaveSettings = () => {
        const settings: UserSettings = {
            name,
            email,
            notifications
        }

        localStorage.setItem('userSettings', JSON.stringify(settings))

        alert('Settings saved successfully!')
    }

    return (
        <div className="settings-page">
            <div className="settings-header">
                <h2>Settings</h2>
                <p>Manage your profile and application preferences.</p>
            </div>

            <div className="settings-card">
                <h3>Profile Settings</h3>

                <div className="settings-field">
                    <label htmlFor="user-name">Name</label>
                    <input
                        id="user-name"
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Enter your name"
                    />
                </div>

                <div className="settings-field">
                    <label htmlFor="user-email">Email</label>
                    <input
                        id="user-email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="Enter your email"
                    />
                </div>
            </div>

            <div className="settings-card">
                <h3>Notification Preferences</h3>

                <label className="notification-option">
                    <input
                        type="checkbox"
                        checked={notifications}
                        onChange={(event) =>
                            setNotifications(event.target.checked)
                        }
                    />
                    Enable Notifications
                </label>

                <p className="notification-status">
                    Notifications are: {notifications ? 'ON' : 'OFF'}
                </p>
            </div>

            <button
                className="save-settings-btn"
                onClick={handleSaveSettings}
            >
                Save Settings
            </button>
        </div>
    )
}

export default Settings
