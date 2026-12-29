// Module ID: 7380
// Function ID: 7381
// Name: id
// Dependencies: []
// Exports: id

// Module 7380 (id)
let c0 = 0;

export const id = () => {
  const result = (c0 + 1) % Number.MAX_SAFE_INTEGER;
  c0 = result;
  return result;
};
