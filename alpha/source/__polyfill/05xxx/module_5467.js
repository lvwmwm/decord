// Module ID: 5467
// Function ID: 5468
// Dependencies: []

// Module 5467
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
