// Module ID: 6960
// Function ID: 6961
// Dependencies: []
// Exports: enableLogging, print

// Module 6960
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
