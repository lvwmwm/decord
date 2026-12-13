// Module ID: 16317
// Function ID: 16318
// Dependencies: []

// Module 16317
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
