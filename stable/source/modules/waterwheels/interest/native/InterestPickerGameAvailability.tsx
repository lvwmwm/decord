// Module ID: 18464
// Function ID: 18465
// Name: InterestPickerGameAvailability
// Dependencies: [6782, 2]
// Exports: isInterestPickerGameAvailable

// Module 18464 (InterestPickerGameAvailability)
import utils from "utils" /* 6782 */;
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
