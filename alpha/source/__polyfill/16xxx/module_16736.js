// Module ID: 16736
// Function ID: 16737
// Dependencies: []

// Module 16736

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
