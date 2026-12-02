// Module ID: 15802
// Function ID: 15803
// Dependencies: []

// Module 15802

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
