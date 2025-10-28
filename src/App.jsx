import { useState } from 'react'
import './App.css'
import Greeting from './Greeting'
import Counter from './Counter'
import FunctionalCounter from './FunctionalCounter'

function App() {
  const [userName, setUserName] = useState('React Developer')

  const handleNameChange = (event) => {
    setUserName(event.target.value)
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>My React App with Vite</h1>
        
        {/* Greeting Component Section */}
        <section className="section">
          <h2>Greeting Component</h2>
          <div className="input-group">
            <label htmlFor="nameInput">Enter your name: </label>
            <input
              id="nameInput"
              type="text"
              value={userName}
              onChange={handleNameChange}
              placeholder="Enter your name"
            />
          </div>
          <Greeting name={userName} />
        </section>

        {/* Class Counter Component */}
        <section className="section">
          <h2>Class Counter Component</h2>
          <Counter />
        </section>

        {/* Functional Counter Component */}
        <section className="section">
          <h2>Functional Counter Component</h2>
          <FunctionalCounter />
        </section>

        {/* Additional Counter Instance */}
        <section className="section">
          <h2>Another Counter Instance</h2>
          <Counter />
        </section>
      </header>
    </div>
  )
}

export default App