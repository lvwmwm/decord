// Module ID: 18746
// Function ID: 18747
// Name: InterestPickerGameAvailability
// Dependencies: [6922, 2]
// Exports: isInterestPickerGameAvailable

// Module 18746 (InterestPickerGameAvailability)
import utils from "utils" /* 6922 */;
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
