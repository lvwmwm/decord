// Module ID: 7825
// Function ID: 7826
// Name: reverse
// Dependencies: []

// Module 7825 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
