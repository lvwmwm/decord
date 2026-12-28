// Module ID: 16782
// Function ID: 16783
// Dependencies: []

// Module 16782
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
