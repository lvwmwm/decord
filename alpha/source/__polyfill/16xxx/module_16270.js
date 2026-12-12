// Module ID: 16270
// Function ID: 16271
// Dependencies: []

// Module 16270

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
