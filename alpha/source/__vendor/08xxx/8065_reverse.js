// Module ID: 8065
// Function ID: 8066
// Name: reverse
// Dependencies: []

// Module 8065 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
