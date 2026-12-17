// Module ID: 7327
// Function ID: 7328
// Name: _nonIterableRest
// Dependencies: []

// Module 7327 (_nonIterableRest)

export default function _nonIterableRest() {
  const typeError = new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  throw typeError;
};
