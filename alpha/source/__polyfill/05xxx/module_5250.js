// Module ID: 5250
// Function ID: 5251
// Dependencies: []

// Module 5250
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
