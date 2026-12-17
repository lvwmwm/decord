// Module ID: 16450
// Function ID: 16451
// Dependencies: []

// Module 16450
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
