// Module ID: 7017
// Function ID: 7018
// Dependencies: []
// Exports: enableLogging, print

// Module 7017
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
