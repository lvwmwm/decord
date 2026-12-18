// Module ID: 16527
// Function ID: 16528
// Dependencies: []

// Module 16527

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
