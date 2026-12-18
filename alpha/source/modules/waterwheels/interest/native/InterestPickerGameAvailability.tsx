// Module ID: 15567
// Function ID: 15568
// Name: InterestPickerGameAvailability
// Dependencies: [6932, 2]
// Exports: isInterestPickerGameAvailable

// Module 15567 (InterestPickerGameAvailability)
import utils from "utils" /* 6932 */;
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
