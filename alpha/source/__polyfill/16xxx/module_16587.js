// Module ID: 16587
// Function ID: 16588
// Dependencies: []

// Module 16587

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
