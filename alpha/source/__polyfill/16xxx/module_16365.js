// Module ID: 16365
// Function ID: 16366
// Dependencies: []

// Module 16365

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
