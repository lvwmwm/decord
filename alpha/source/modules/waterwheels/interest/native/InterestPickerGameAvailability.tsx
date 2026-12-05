// Module ID: 18420
// Function ID: 18421
// Name: InterestPickerGameAvailability
// Dependencies: [6779, 2]
// Exports: isInterestPickerGameAvailable

// Module 18420 (InterestPickerGameAvailability)
import utils from "utils" /* 6779 */;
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
