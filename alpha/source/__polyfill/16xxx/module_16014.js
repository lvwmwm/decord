// Module ID: 16014
// Function ID: 16015
// Dependencies: []

// Module 16014

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
