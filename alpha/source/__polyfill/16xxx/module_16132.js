// Module ID: 16132
// Function ID: 16133
// Dependencies: []

// Module 16132
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
