// Module ID: 16774
// Function ID: 16775
// Dependencies: []

// Module 16774
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
