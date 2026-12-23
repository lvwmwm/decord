// Module ID: 8167
// Function ID: 8168
// Name: reverse
// Dependencies: []

// Module 8167 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
