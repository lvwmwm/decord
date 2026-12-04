// Module ID: 6984
// Function ID: 6985
// Dependencies: []
// Exports: enableLogging, print

// Module 6984
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
