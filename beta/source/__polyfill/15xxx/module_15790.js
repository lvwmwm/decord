// Module ID: 15790
// Function ID: 15791
// Dependencies: []

// Module 15790
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
