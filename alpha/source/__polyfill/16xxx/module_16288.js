// Module ID: 16288
// Function ID: 16289
// Dependencies: []

// Module 16288
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
