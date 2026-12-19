// Module ID: 16584
// Function ID: 16585
// Dependencies: []

// Module 16584

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
