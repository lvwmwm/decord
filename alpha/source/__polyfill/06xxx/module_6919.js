// Module ID: 6919
// Function ID: 6920
// Dependencies: []
// Exports: enableLogging, print

// Module 6919
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
