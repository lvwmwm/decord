// Module ID: 15946
// Function ID: 15947
// Dependencies: []

// Module 15946

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
