// Module ID: 15752
// Function ID: 15753
// Name: InterestPickerGameAvailability
// Dependencies: [7000, 2]
// Exports: isInterestPickerGameAvailable

// Module 15752 (InterestPickerGameAvailability)
import utils from "utils" /* 7000 */;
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
