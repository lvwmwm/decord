// Module ID: 15992
// Function ID: 15993
// Dependencies: []

// Module 15992
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
