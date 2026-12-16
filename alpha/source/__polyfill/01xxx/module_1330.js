// Module ID: 1330
// Function ID: 1331
// Dependencies: []

// Module 1330
const isNaN = Number.isNaN || (function isNaN(arg0) {
  return arg0 != arg0;
});

export default isNaN;
