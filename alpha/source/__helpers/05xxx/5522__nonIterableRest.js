// Module ID: 5522
// Function ID: 5523
// Name: _nonIterableRest
// Dependencies: []

// Module 5522 (_nonIterableRest)

export default function _nonIterableRest() {
  const typeError = new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  throw typeError;
};
