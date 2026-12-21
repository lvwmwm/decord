// Module ID: 16638
// Function ID: 16639
// Dependencies: []

// Module 16638
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
