import { useState } from 'react'
import UserContext from './usercontext.jsx'
import Parent from './parent.jsx'
import './App.css'


function App() {
  const [user, setUser] = useState('Priyanka')

  return (
    <>
      <UserContext.Provider value={user}>
        <div>
          <h3>User Context</h3>
          <Parent/>
        </div>
        </UserContext.Provider>
  
    </>
  )
}

export default App
