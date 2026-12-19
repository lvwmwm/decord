// Module ID: 16630
// Function ID: 16631
// Dependencies: []

// Module 16630
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
