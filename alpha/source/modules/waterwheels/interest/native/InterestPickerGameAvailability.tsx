// Module ID: 18547
// Function ID: 18548
// Name: InterestPickerGameAvailability
// Dependencies: [6831, 2]
// Exports: isInterestPickerGameAvailable

// Module 18547 (InterestPickerGameAvailability)
import utils from "utils" /* 6831 */;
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
