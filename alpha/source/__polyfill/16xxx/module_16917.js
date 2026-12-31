// Module ID: 16917
// Function ID: 16918
// Dependencies: []

// Module 16917
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
