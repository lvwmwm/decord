// Module ID: 7408
// Function ID: 7409
// Name: _nonIterableRest
// Dependencies: []

// Module 7408 (_nonIterableRest)

export default function _nonIterableRest() {
  const typeError = new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  throw typeError;
};
