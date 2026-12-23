// Module ID: 16763
// Function ID: 16764
// Dependencies: []

// Module 16763
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
