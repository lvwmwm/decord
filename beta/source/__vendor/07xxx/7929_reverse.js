// Module ID: 7929
// Function ID: 7930
// Name: reverse
// Dependencies: []

// Module 7929 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
