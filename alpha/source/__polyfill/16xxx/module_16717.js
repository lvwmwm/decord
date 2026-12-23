// Module ID: 16717
// Function ID: 16718
// Dependencies: []

// Module 16717

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
