// Module ID: 5233
// Function ID: 5234
// Dependencies: []

// Module 5233
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
