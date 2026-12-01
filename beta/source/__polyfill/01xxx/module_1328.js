// Module ID: 1328
// Function ID: 1329
// Dependencies: []

// Module 1328
const isNaN = Number.isNaN || (function isNaN(arg0) {
  return arg0 != arg0;
});

export default isNaN;
