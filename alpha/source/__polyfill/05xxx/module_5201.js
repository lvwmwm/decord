// Module ID: 5201
// Function ID: 5202
// Dependencies: []

// Module 5201
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
