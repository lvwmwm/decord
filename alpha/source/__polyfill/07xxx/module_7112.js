// Module ID: 7112
// Function ID: 7113
// Dependencies: []
// Exports: enableLogging, print

// Module 7112
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
