// Module ID: 16274
// Function ID: 16275
// Dependencies: []

// Module 16274

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
