// Module ID: 16320
// Function ID: 16321
// Dependencies: []

// Module 16320
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
