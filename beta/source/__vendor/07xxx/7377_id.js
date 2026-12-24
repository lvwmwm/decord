// Module ID: 7377
// Function ID: 7378
// Name: id
// Dependencies: []
// Exports: id

// Module 7377 (id)
let c0 = 0;

export const id = () => {
  const result = (c0 + 1) % Number.MAX_SAFE_INTEGER;
  c0 = result;
  return result;
};
