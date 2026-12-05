// Module ID: 18338
// Function ID: 18339
// Name: InterestPickerGameAvailability
// Dependencies: [6806, 2]
// Exports: isInterestPickerGameAvailable

// Module 18338 (InterestPickerGameAvailability)
import utils from "utils" /* 6806 */;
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
