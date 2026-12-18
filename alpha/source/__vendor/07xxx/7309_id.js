// Module ID: 7309
// Function ID: 7310
// Name: id
// Dependencies: []
// Exports: id

// Module 7309 (id)
let c0 = 0;

export const id = () => {
  const result = (c0 + 1) % Number.MAX_SAFE_INTEGER;
  c0 = result;
  return result;
};
