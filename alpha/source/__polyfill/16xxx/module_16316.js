// Module ID: 16316
// Function ID: 16317
// Dependencies: []

// Module 16316
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
