// Module ID: 16187
// Function ID: 16188
// Dependencies: []

// Module 16187
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
