// Module ID: 7893
// Function ID: 7894
// Name: reverse
// Dependencies: []

// Module 7893 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
