// Module ID: 6977
// Function ID: 6978
// Dependencies: []
// Exports: enableLogging, print

// Module 6977
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
