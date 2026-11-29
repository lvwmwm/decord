// Module ID: 15744
// Function ID: 15745
// Dependencies: []

// Module 15744

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
