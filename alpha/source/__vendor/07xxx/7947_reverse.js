// Module ID: 7947
// Function ID: 7948
// Name: reverse
// Dependencies: []

// Module 7947 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
