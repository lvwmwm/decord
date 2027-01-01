// Module ID: 16931
// Function ID: 16932
// Dependencies: []

// Module 16931
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
