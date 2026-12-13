// Module ID: 16271
// Function ID: 16272
// Dependencies: []

// Module 16271

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
