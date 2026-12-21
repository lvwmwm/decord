// Module ID: 15635
// Function ID: 15636
// Name: InterestPickerGameAvailability
// Dependencies: [6904, 2]
// Exports: isInterestPickerGameAvailable

// Module 15635 (InterestPickerGameAvailability)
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
