// Module ID: 1329
// Function ID: 1330
// Dependencies: []

// Module 1329
const isNaN = Number.isNaN || (function isNaN(arg0) {
  return arg0 != arg0;
});

export default isNaN;
