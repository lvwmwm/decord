// Module ID: 16155
// Function ID: 16156
// Dependencies: []

// Module 16155

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
