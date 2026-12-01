// Module ID: 5494
// Function ID: 5495
// Name: id
// Dependencies: []
// Exports: id

// Module 5494 (id)
let c0 = 0;

export const id = () => {
  const result = (c0 + 1) % Number.MAX_SAFE_INTEGER;
  c0 = result;
  return result;
};
