// Module ID: 5265
// Function ID: 5266
// Dependencies: []

// Module 5265
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
