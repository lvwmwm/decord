// Module ID: 16885
// Function ID: 16886
// Dependencies: []

// Module 16885

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
