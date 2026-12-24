// Module ID: 8168
// Function ID: 8169
// Name: head
// Dependencies: []

// Module 8168 (head)

export default function head(arg0) {
  let first;
  if (arg0) {
    if (arg0.length) {
      first = arg0[0];
    }
  }
  return first;
};
