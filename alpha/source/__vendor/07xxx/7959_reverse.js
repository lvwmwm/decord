// Module ID: 7959
// Function ID: 7960
// Name: reverse
// Dependencies: []

// Module 7959 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
