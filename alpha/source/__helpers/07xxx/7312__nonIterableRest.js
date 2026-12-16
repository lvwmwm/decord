// Module ID: 7312
// Function ID: 7313
// Name: _nonIterableRest
// Dependencies: []

// Module 7312 (_nonIterableRest)

export default function _nonIterableRest() {
  const typeError = new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  throw typeError;
};
