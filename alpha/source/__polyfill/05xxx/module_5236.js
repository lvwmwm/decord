// Module ID: 5236
// Function ID: 5237
// Dependencies: []

// Module 5236
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
