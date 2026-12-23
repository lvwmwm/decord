// Module ID: 7182
// Function ID: 7183
// Dependencies: []
// Exports: enableLogging, print

// Module 7182
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
