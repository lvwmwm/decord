// Module ID: 16363
// Function ID: 16364
// Dependencies: []

// Module 16363

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
