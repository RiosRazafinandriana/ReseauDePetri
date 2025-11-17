# RDP Petri ReactFlow

Prototype React + React Flow visualizer for a Petri net.

## Quickstart

1. Install dependencies:
   ```
   npm install
   ```

2. Run dev server:
   ```
   npm run dev
   ```

3. Open the Vite URL shown in the terminal (usually http://localhost:5173).

## Notes

- Click a transition node to attempt to fire it. If all its pre-places have >=1 token, the transition fires: tokens animate from pre places to post places and marking updates.
- Adjust `transitionsDef` in `src/utils/petriModel.js` to match exact PRE/POST matrices from your PPTX if needed.
