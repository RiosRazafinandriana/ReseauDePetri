export const initialMarking = [3,0,0,0,0,1,2,0,0,0,0,0,1,1]

export const transitionsDef = [
  { id: 'T1', pre: [0], post: [1] },
  { id: 'T2', pre: [1], post: [2] },
  { id: 'T3', pre: [2], post: [3] },
  { id: 'T4', pre: [3], post: [4,6] },
  { id: 'T5', pre: [4], post: [5] },
  { id: 'T6', pre: [5,6], post: [7] },
  { id: 'T7', pre: [6], post: [5] },
  { id: 'T8', pre: [7], post: [8,13] },
  { id: 'T9', pre: [8], post: [9] },
  { id: 'T10', pre: [9], post: [10] },
  { id: 'T11', pre: [10], post: [11] },
  { id: 'T12', pre: [11], post: [12] },
  { id: 'T13', pre: [12], post: [] },
  { id: 'T14', pre: [13], post: [5] },
  { id: 'T15', pre: [], post: [0] },
  { id: 'T16', pre: [12], post: [] }
]
