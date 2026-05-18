import './App.css'
import Die from './components/Die.jsx'
import { useState, useRef, useEffect } from 'react'
import { nanoid } from 'nanoid'

function App() {
  const [dice, setDice] = useState(() => generateNewDice())
  const buttonRef = useRef(null)

  const gameWon =
    dice.every(die => die.isHeld) &&
    dice.every(die => die.value === dice[0].value)

  useEffect(() => {
    if (gameWon) {
      buttonRef.current.focus()
    }
  }, [gameWon])

  function generateNewDice() {
    const newDice = []
    for (let i = 0; i < 10; i++) {
      newDice.push({
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid()
      })
    }
    return newDice
  }

  function rollDice() {
    if (gameWon) {
      setDice(generateNewDice())
    } else {
      setDice(oldDice =>
        oldDice.map(die =>
          die.isHeld
            ? die
            : { ...die, value: Math.ceil(Math.random() * 6) }
        )
      )
    }
  }

  function hold(id) {
    setDice(oldDice =>
      oldDice.map(die =>
        die.id === id
          ? { ...die, isHeld: !die.isHeld }
          : die
      )
    )
  }

  const diceElements = dice.map(dieObj => (
    <Die
      key={dieObj.id}
      value={dieObj.value}
      isHeld={dieObj.isHeld}
      hold={() => hold(dieObj.id)}
    />
  ))

  return (
    <main className="page">
      <h1 className="title">Tenzies</h1>

      <p className="instructions">
        Roll until all dice are the same. Click each die to freeze it.
      </p>

      <div className="box">
        {diceElements}
      </div>

      <button
        ref={buttonRef}
        className="roll-dice"
        onClick={rollDice} >
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  )
}

export default App