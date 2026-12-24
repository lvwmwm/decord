// Module ID: 8165
// Function ID: 8166
// Name: reverse
// Dependencies: []

// Module 8165 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
