// Module ID: 7016
// Function ID: 7017
// Dependencies: []
// Exports: enableLogging, print

// Module 7016
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
