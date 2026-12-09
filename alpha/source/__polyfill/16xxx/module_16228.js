// Module ID: 16228
// Function ID: 16229
// Dependencies: []

// Module 16228
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
