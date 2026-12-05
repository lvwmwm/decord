// Module ID: 16086
// Function ID: 16087
// Dependencies: []

// Module 16086

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
