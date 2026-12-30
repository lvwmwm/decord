// Module ID: 16850
// Function ID: 16851
// Dependencies: []

// Module 16850

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
