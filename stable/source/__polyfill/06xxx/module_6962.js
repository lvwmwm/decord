// Module ID: 6962
// Function ID: 6963
// Dependencies: []
// Exports: enableLogging, print

// Module 6962
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
