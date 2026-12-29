// Module ID: 7183
// Function ID: 7184
// Dependencies: []
// Exports: enableLogging, print

// Module 7183
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
