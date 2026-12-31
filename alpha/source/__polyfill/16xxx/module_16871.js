// Module ID: 16871
// Function ID: 16872
// Dependencies: []

// Module 16871

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
