import 'bootstrap/dist/css/bootstrap.css';
import { useEffect, useState } from 'react'

function App() {
  const [seconds, setSeconds] = useState(() => JSON.parse(localStorage.getItem('stopwatch') || 'null')?.seconds ?? 0);
  const [running, setRunning] = useState(false)
  const [laps, setLaps] = useState([])

  useEffect(() => {
    if (!running) return undefined
    const intervalId = setInterval((value) => {
      setSeconds(seconds+1)
      clearInterval(intervalId)      
    }, 1000);


    [running]
  })

  const stop = () => {
    setRunning(false)
    console.log(`seconds: ${seconds}, laps: [${laps}]`)     
  }

  const reset = () => {
    setSeconds(0)
    console.log(`seconds: ${seconds}, laps: [${laps}]`)  
    setLaps([])  
  }

  const addLap = () => {
    const newLaps = [...laps, seconds]
    setLaps(newLaps)
    console.log(`seconds: ${seconds}, laps: [${newLaps}]`)
  }

  const wyczysc = () => {
    console.log("Pamięć wyczyszczona")
    setSeconds(0)
    setLaps([])  
  }

  return (
    <div>
      <h2>Stoper</h2>
      <h1>{seconds} s</h1>

      <div className="btn-group" role="group">
        <button type="button" className="btn btn-success" onClick={() => setRunning(true)} disabled={running}>Start</button>
        <button type="button" className="btn btn-danger" onClick={stop} disabled={!running}>Stop</button>
        <button type="button" className="btn btn-secondary" onClick={reset} disabled={running}>Reset</button>
        <button type="button" className="btn btn-info" onClick={addLap} disabled={!running}>Okrążenie</button>
      </div>
      <p></p>
      <button type="button" className="btn btn-outline-danger" onClick={wyczysc} disabled={running}>Wyczyść pamięć</button>
      <ol>
        {laps.map((lap, index) => (<li key={index}>{lap} s</li>))}
      </ol>
    </div>
  )
}

export default App
