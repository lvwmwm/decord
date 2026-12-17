// Module ID: 7102
// Function ID: 7103
// Dependencies: []
// Exports: enableLogging, print

// Module 7102
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
