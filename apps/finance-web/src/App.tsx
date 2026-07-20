import { useEffect, useState } from 'react'

function App() {
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    fetch('http://localhost:8080/api/health')
      .then(response => response.text())
      .then(data => setMessage(data))
      .catch(error => {
        console.error(error)
        setMessage('Unable to connect to Finance API')
      })
  }, [])

  return (
    <div>
      <h1>Finance Tracker</h1>
      <p>Backend status: {message}</p>
    </div>
  )
}

export default App