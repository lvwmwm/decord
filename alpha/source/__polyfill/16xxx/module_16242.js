// Module ID: 16242
// Function ID: 16243
// Dependencies: []

// Module 16242

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
