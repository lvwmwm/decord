// Module ID: 5235
// Function ID: 5236
// Dependencies: []

// Module 5235
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
