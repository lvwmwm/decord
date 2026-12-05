// Module ID: 6959
// Function ID: 6960
// Dependencies: []
// Exports: enableLogging, print

// Module 6959
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
