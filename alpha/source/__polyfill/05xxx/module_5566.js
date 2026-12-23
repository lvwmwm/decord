// Module ID: 5566
// Function ID: 5567
// Dependencies: []

// Module 5566
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
