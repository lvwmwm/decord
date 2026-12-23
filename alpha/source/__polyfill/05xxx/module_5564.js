// Module ID: 5564
// Function ID: 5565
// Dependencies: []

// Module 5564
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
