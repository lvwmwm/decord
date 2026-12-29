// Module ID: 16787
// Function ID: 16788
// Dependencies: []

// Module 16787

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
