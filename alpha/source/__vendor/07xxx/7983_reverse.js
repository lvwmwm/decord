// Module ID: 7983
// Function ID: 7984
// Name: reverse
// Dependencies: []

// Module 7983 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
