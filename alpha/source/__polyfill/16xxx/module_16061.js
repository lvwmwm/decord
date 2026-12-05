// Module ID: 16061
// Function ID: 16062
// Dependencies: []

// Module 16061
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
