// Module ID: 8170
// Function ID: 8171
// Name: reverse
// Dependencies: []

// Module 8170 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
