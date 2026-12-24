// Module ID: 7180
// Function ID: 7181
// Dependencies: []
// Exports: enableLogging, print

// Module 7180
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
