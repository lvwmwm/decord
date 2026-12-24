// Module ID: 16727
// Function ID: 16728
// Dependencies: []

// Module 16727

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
