// Module ID: 16573
// Function ID: 16574
// Dependencies: []

// Module 16573
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
