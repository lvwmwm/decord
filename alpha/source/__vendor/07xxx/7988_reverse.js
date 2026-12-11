// Module ID: 7988
// Function ID: 7989
// Name: reverse
// Dependencies: []

// Module 7988 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
