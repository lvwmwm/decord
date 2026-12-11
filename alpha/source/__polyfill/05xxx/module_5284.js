// Module ID: 5284
// Function ID: 5285
// Dependencies: []

// Module 5284
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
