// Module ID: 15902
// Function ID: 15903
// Name: InterestPickerGameAvailability
// Dependencies: [7003, 2]
// Exports: isInterestPickerGameAvailable

// Module 15902 (InterestPickerGameAvailability)
import utils from "utils" /* 7003 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestPickerGameAvailability.tsx");

export function isInterestPickerGameAvailable(game) {
  let tmp = null != game;
  if (tmp) {
    const obj = utils;
    tmp = !obj.isAgeRestrictedContentClassification(game.contentClassification);
  }
  return tmp;
}
