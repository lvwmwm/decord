// Module ID: 16411
// Function ID: 16412
// Dependencies: []

// Module 16411
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
