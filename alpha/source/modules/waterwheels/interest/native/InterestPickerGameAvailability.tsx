// Module ID: 18502
// Function ID: 18503
// Name: InterestPickerGameAvailability
// Dependencies: [6797, 2]
// Exports: isInterestPickerGameAvailable

// Module 18502 (InterestPickerGameAvailability)
import utils from "utils" /* 6797 */;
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
