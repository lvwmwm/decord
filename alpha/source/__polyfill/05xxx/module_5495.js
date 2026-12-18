// Module ID: 5495
// Function ID: 5496
// Dependencies: []

// Module 5495
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
