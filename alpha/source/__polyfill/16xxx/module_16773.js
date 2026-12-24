// Module ID: 16773
// Function ID: 16774
// Dependencies: []

// Module 16773
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
