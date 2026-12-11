// Module ID: 7011
// Function ID: 7012
// Dependencies: []
// Exports: enableLogging, print

// Module 7011
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
