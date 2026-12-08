// Module ID: 18477
// Function ID: 18478
// Name: InterestPickerGameAvailability
// Dependencies: [6783, 2]
// Exports: isInterestPickerGameAvailable

// Module 18477 (InterestPickerGameAvailability)
import utils from "utils" /* 6783 */;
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
