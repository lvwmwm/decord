// Module ID: 5361
// Function ID: 5362
// Dependencies: []

// Module 5361
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
