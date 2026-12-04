// Module ID: 7958
// Function ID: 7959
// Name: reverse
// Dependencies: []

// Module 7958 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
