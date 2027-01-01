// Module ID: 8168
// Function ID: 8169
// Name: reverse
// Dependencies: []

// Module 8168 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
