// Module ID: 16142
// Function ID: 16143
// Dependencies: []

// Module 16142

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
