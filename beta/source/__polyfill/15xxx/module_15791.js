// Module ID: 15791
// Function ID: 15792
// Dependencies: []

// Module 15791
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
