// Module ID: 16728
// Function ID: 16729
// Dependencies: []

// Module 16728

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
