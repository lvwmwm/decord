// Module ID: 16143
// Function ID: 16144
// Dependencies: []

// Module 16143

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
