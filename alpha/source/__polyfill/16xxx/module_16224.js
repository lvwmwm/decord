// Module ID: 16224
// Function ID: 16225
// Dependencies: []

// Module 16224

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
