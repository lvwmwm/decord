// Module ID: 15745
// Function ID: 15746
// Dependencies: []

// Module 15745

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
