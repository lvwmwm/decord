// Module ID: 5148
// Function ID: 5149
// Dependencies: []

// Module 5148
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
