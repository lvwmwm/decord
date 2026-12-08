// Module ID: 6963
// Function ID: 6964
// Dependencies: []
// Exports: enableLogging, print

// Module 6963
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
