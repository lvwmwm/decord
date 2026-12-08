// Module ID: 7933
// Function ID: 7934
// Name: reverse
// Dependencies: []

// Module 7933 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
