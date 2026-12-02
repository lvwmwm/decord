// Module ID: 15848
// Function ID: 15849
// Dependencies: []

// Module 15848
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
