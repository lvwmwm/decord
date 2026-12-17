// Module ID: 8080
// Function ID: 8081
// Name: head
// Dependencies: []

// Module 8080 (head)

export default function head(arg0) {
  let first;
  if (arg0) {
    if (arg0.length) {
      first = arg0[0];
    }
  }
  return first;
};
