// Module ID: 7211
// Function ID: 7212
// Name: _nonIterableRest
// Dependencies: []

// Module 7211 (_nonIterableRest)

export default function _nonIterableRest() {
  const typeError = new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  throw typeError;
};
