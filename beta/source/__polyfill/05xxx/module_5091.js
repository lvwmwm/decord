// Module ID: 5091
// Function ID: 5092
// Dependencies: []

// Module 5091
const fn = Array.isArray || ((arg0) => {
  return "[object Array]" == toString.call(arg0);
});

export default fn;
