// Module ID: 5356
// Function ID: 5357
// Dependencies: []

// Module 5356
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
