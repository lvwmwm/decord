// Module ID: 16188
// Function ID: 16189
// Dependencies: []

// Module 16188
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
