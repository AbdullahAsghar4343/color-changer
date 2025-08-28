
// import Square from "./Square"
// import Input from "./Input"
import { useState } from "react"

function App() {
  const [colorValue, setColorValue] = useState('')
  return (
    <div className='App'>
      <Square 
        colorValue={colorValue}
      />
      <Input
        colorValue={colorValue}
        setColorValue={setColorValue}
      />
    </div>
  )
};

const Square = ({ colorValue = 'Emty Color value' }) => {
    return (
        <section
            className="square"
            style={{background: colorValue}}
        >
            <p>{colorValue ? colorValue : 'Emty value'}</p>
        </section>
    )
};

const Input = ({ colorValue, setColorValue }) => {
    return (
        <form onSubmit={(e) => e.preventDefault()}>
            <label>Add Color Name:</label>
            <input
                autoFocus
                autoComplete="off"
                type="text"
                placeholder="add color name"
                required
                value={colorValue}
                onChange={(e) => setColorValue(e.target.value)}
            />
        </form>
    )
};

export default App
