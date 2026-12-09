// Module ID: 7931
// Function ID: 7932
// Name: reverse
// Dependencies: []

// Module 7931 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
