// Module ID: 8064
// Function ID: 8065
// Name: head
// Dependencies: []

// Module 8064 (head)

export default function head(arg0) {
  let first;
  if (arg0) {
    if (arg0.length) {
      first = arg0[0];
    }
  }
  return first;
};
