// Module ID: 7188
// Function ID: 7189
// Name: _nonIterableRest
// Dependencies: []

// Module 7188 (_nonIterableRest)

export default function _nonIterableRest() {
  const typeError = new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  throw typeError;
};
