// Module ID: 6986
// Function ID: 6987
// Dependencies: []
// Exports: enableLogging, print

// Module 6986
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
