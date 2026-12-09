// Module ID: 7174
// Function ID: 7175
// Name: id
// Dependencies: []
// Exports: id

// Module 7174 (id)
let c0 = 0;

export const id = () => {
  const result = (c0 + 1) % Number.MAX_SAFE_INTEGER;
  c0 = result;
  return result;
};
