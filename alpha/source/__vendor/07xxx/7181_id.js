// Module ID: 7181
// Function ID: 7182
// Name: id
// Dependencies: []
// Exports: id

// Module 7181 (id)
let c0 = 0;

export const id = () => {
  const result = (c0 + 1) % Number.MAX_SAFE_INTEGER;
  c0 = result;
  return result;
};
