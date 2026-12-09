// Module ID: 16182
// Function ID: 16183
// Dependencies: []

// Module 16182

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
