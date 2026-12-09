// Module ID: 7882
// Function ID: 7883
// Name: reverse
// Dependencies: []

// Module 7882 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
