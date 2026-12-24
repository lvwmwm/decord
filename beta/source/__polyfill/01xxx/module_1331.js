// Module ID: 1331
// Function ID: 1332
// Dependencies: []

// Module 1331
const isNaN = Number.isNaN || (function isNaN(arg0) {
  return arg0 != arg0;
});

export default isNaN;
