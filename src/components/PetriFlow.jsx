import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useReactFlow,
  Handle,
} from 'reactflow'

const PlaceNode = ({ data }) => {
  const { label, tokens } = data
  return (
    <div className="place-node" data-id={label}>
      <div className="place-label">{label}</div>
      <div className="tokens">
        {Array.from({length: tokens}).map((_, idx) => (
          <div key={idx} className="token" style={{animationDelay:`${idx*80}ms`}} />
        ))}
      </div>
      <Handle type="target" position="top" style={{background:'#999'}} />
      <Handle type="source" position="bottom" style={{background:'#666'}} />
    </div>
  )
}

const TransitionNode = ({ data }) => {
  const { id, enabled, onClick } = data
  return (
    <div className={`transition-node ${enabled ? 'enabled' : 'disabled'}`} onClick={onClick}>
      <div className="tri" />
      <div className="trans-id">{id}</div>
      <Handle type="target" position="left" style={{background:'#333'}} />
      <Handle type="source" position="right" style={{background:'#333'}} />
    </div>
  )
}

const nodeTypes = {
  placeNode: PlaceNode,
  transitionNode: TransitionNode
}

export default function PetriFlow({ marking, setMarking, transitions, onFire }){
  const flowRef = useRef(null)
  const rf = useReactFlow ? useReactFlow() : null

  const { nodes, edges } = useMemo(() => {
    const placePositions = [
      {x:50,y:20},{x:250,y:20},{x:450,y:20},{x:650,y:20},
      {x:850,y:180},{x:750,y:340},{x:550,y:180},{x:550,y:500},
      {x:550,y:700},{x:250,y:700},{x:250,y:500},{x:250,y:340},
      {x:0,y:440},{x:850,y:480}
    ]

    const pNodes = placePositions.map((pos, i) => ({
      id: `P${i+1}`,
      type: 'placeNode',
      position: {x: pos.x, y: pos.y},
      data: { label: `P${i+1}`, tokens: marking[i] || 0 }
    }))

    const tPositions = transitions.map((t,i) => {
      if (t.id === 'T15') {
        
        return { x: 50, y: -60 } 
      }
      if (t.id === 'T12') {
        
        return { x: 50, y: 350 } 
      }
      if (t.id === 'T11') {
        
        return { x: 180, y: 500 } 
      }
      if (t.id === 'T8') {
        
        return { x: 600, y: 620 } 
      }
      if (t.id === 'T7') {
        
        return { x: 650, y: 300 } 
      }
      if (t.id === 'T5') {
        
        return { x: 950, y: 280 } 
      }
      if (t.id === 'T6') {
        
        return { x: 650, y: 440 } 
      }
      if (t.id === 'T14') {
        
        return { x: 990, y: 590 } 
      }
      if (t.id === 'T1') {
        
        return { x: 195, y: 40 } 
      }
      if (t.id === 'T2') {
        return { x: 395, y: 40 } 
      }
      if (t.id === 'T3') {
        return { x: 595, y: 40 } 
      }
      if (t.id === 'T10') {
        return { x: 350, y: 850 } 
      }
      const refPlace = (t.pre && t.pre.length>0) ? t.pre[0] : 0
      const p = placePositions[refPlace]
      return {x: p.x + 120 + (i%3)*-40, y: p.y + 40 + Math.floor(i/3)*60}
    })

    const tNodes = transitions.map((t,i) => ({
      id: t.id,
      type: 'transitionNode',
      position: tPositions[i],
      data: {
        id: t.id,
        enabled: t.pre.every(pi => (marking[pi] || 0) > 0),
        onClick: () => fireTransition(t)
      }
    }))

    const e = []
    transitions.forEach((t) => {
      t.pre.forEach(pi => {
        e.push({ id: `e-${t.id}-in-${pi}`, source: `P${pi+1}`, target: t.id, animated: false, markerEnd: {type:'arrow'}, style: { strokeWidth: 1.5, stroke: '#111' }})
      })
      t.post.forEach(po => {
        e.push({ id: `e-${t.id}-out-${po}`, source: t.id, target: `P${po+1}`, animated: false, style: { strokeWidth: 1.5, stroke: '#111' } })
      })
    })

    return { nodes: [...pNodes, ...tNodes], edges: e }

  }, [marking, transitions])

  const fireTransition = useCallback((t) => {
    const enabled = t.pre.every(pi => (marking[pi]||0) > 0)
    if(!enabled) return

    const newM = [...marking]
    t.pre.forEach(pi => newM[pi] = Math.max(0, newM[pi]-1))

    const pairs = []
    t.pre.forEach(pi => t.post.forEach(po => pairs.push({from:`P${pi+1}`, to:`P${po+1}`})))

    const container = document.querySelector('.reactflow') || document.body
    pairs.forEach((pair, idx) => {
      const fromEl = document.querySelector(`[data-id='${pair.from}']`)
      const toEl = document.querySelector(`[data-id='${pair.to}']`)
      if(!fromEl || !toEl) return
      const fromRect = fromEl.getBoundingClientRect()
      const toRect = toEl.getBoundingClientRect()
      const token = document.createElement('div')
      token.className = 'floating-token'
      token.style.left = (fromRect.left + fromRect.width/2) + 'px'
      token.style.top = (fromRect.top + fromRect.height/2) + 'px'
      document.body.appendChild(token)

      
      requestAnimationFrame(() => {
        token.style.transform = `translate(${toRect.left - fromRect.left}px, ${toRect.top - fromRect.top}px)`
        token.style.opacity = '1'
      })

      
      setTimeout(() => {
        token.style.opacity = '0'
        token.remove()
      }, 900)
    })

    setTimeout(() => {
      t.post.forEach(po => newM[po] = (newM[po]||0)+1)
      setMarking(newM)
      if(onFire) onFire(t.id)
    }, 850)

  }, [marking, setMarking, onFire])

  useEffect(() => {
  }, [fireTransition])

  return (
    <div className="petri-flow-wrapper" style={{height: '700px'}}>
      <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView attributionPosition="bottom-left">
        <Background gap={16} />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  )
}
