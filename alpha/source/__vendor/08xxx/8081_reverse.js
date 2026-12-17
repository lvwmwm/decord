// Module ID: 8081
// Function ID: 8082
// Name: reverse
// Dependencies: []

// Module 8081 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
