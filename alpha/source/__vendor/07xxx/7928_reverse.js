// Module ID: 7928
// Function ID: 7929
// Name: reverse
// Dependencies: []

// Module 7928 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
