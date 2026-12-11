// Module ID: 5288
// Function ID: 5289
// Dependencies: []

// Module 5288
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
