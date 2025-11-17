import React, { useCallback, useState } from 'react'
import PetriFlow from './components/PetriFlow'
import { initialMarking, transitionsDef } from './utils/petriModel'
import './app.css'
import { ReactFlowProvider } from 'reactflow'

export default function App(){
  const [marking, setMarking] = useState(initialMarking)
  const [log, setLog] = useState([])

  const pushLog = useCallback((text) => {
    setLog(l => [
      {ts: new Date().toLocaleTimeString(), text},
      ...l].slice(0,50)
    )
  }, [])

  return (
    <div className="app-root">
      <header className="topbar">
        <h2>Visualisateur Réseau de Petri - Système de gestion d'incidence dans un centre de données IT</h2>
        <div className="top-actions">Marquage initiale: {initialMarking.join(', ')}</div>
      </header>

      <main className="main">
        <section className="flow-area">
          <ReactFlowProvider>
            <PetriFlow
              marking={marking}
              setMarking={setMarking}
              transitions={transitionsDef}
              onFire={(tId) => pushLog(`Transition ${tId} franchie`)}
            />
          </ReactFlowProvider>
          
        </section>

        <aside className="side">
          <div className="panel">
            <h3>Historique</h3>
            <div className="log">
              {log.length===0 ? <div className="muted">Aucune action</div> : log.slice().reverse().map((l,i) => (
                <div key={i} className="log-item"><strong>{l.ts}</strong> — {l.text}</div>
              ))}
            </div>
            <div className="controls">
              <button onClick={() => { setMarking(initialMarking); pushLog('Reset du marquage') }}>Reset</button>
            </div>
          </div>
        </aside>
      </main>

      <footer className="footer">Prototype — clique sur une transition activable pour la franchir. Les jetons se déplacent avec une animation.</footer>
    </div>
  )
}
