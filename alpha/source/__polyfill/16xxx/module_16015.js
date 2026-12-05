// Module ID: 16015
// Function ID: 16016
// Dependencies: []

// Module 16015

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
