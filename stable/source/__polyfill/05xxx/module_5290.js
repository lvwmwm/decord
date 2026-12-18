// Module ID: 5290
// Function ID: 5291
// Dependencies: []

// Module 5290
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
