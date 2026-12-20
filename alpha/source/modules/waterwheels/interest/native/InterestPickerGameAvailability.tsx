// Module ID: 15630
// Function ID: 15631
// Name: InterestPickerGameAvailability
// Dependencies: [6904, 2]
// Exports: isInterestPickerGameAvailable

// Module 15630 (InterestPickerGameAvailability)
import utils from "utils" /* 6904 */;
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
