// Module ID: 16141
// Function ID: 16142
// Dependencies: []

// Module 16141

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
