// Module ID: 16409
// Function ID: 16410
// Dependencies: []

// Module 16409
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
