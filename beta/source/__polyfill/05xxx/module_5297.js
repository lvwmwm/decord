// Module ID: 5297
// Function ID: 5298
// Dependencies: []
// Exports: enableLogging, print

// Module 5297
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
