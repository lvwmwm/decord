// Module ID: 8067
// Function ID: 8068
// Name: reverse
// Dependencies: []

// Module 8067 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
