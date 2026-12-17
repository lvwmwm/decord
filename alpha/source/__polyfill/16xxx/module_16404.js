// Module ID: 16404
// Function ID: 16405
// Dependencies: []

// Module 16404

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
