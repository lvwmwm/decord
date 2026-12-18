// Module ID: 8094
// Function ID: 8095
// Name: head
// Dependencies: []

// Module 8094 (head)

export default function head(arg0) {
  let first;
  if (arg0) {
    if (arg0.length) {
      first = arg0[0];
    }
  }
  return first;
};
