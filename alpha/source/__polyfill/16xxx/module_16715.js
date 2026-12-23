// Module ID: 16715
// Function ID: 16716
// Dependencies: []

// Module 16715

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
