// Module ID: 16189
// Function ID: 16190
// Dependencies: []

// Module 16189
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
