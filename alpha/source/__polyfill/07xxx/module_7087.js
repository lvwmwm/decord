// Module ID: 7087
// Function ID: 7088
// Dependencies: []
// Exports: enableLogging, print

// Module 7087
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
