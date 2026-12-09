// Module ID: 5579
// Function ID: 5580
// Name: _nonIterableRest
// Dependencies: []

// Module 5579 (_nonIterableRest)

export default function _nonIterableRest() {
  const typeError = new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  throw typeError;
};
