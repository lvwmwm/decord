// Module ID: 16592
// Function ID: 16593
// Dependencies: []

// Module 16592

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
