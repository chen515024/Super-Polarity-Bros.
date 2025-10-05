import './App.css'
import { GameCanvas } from './components/GameCanvas'

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 24 }}>
      <h1 style={{ marginBottom: 8 }}>超级马里奥（骨架）</h1>
      <p style={{ marginTop: 0, marginBottom: 12, opacity: 0.7 }}>方向键左右移动小方块</p>
      <GameCanvas />
    </div>
  )
}

export default App
