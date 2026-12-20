// Module ID: 16633
// Function ID: 16634
// Dependencies: []

// Module 16633
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
