// Module ID: 15765
// Function ID: 15766
// Name: InterestPickerGameAvailability
// Dependencies: [7002, 2]
// Exports: isInterestPickerGameAvailable

// Module 15765 (InterestPickerGameAvailability)
import utils from "utils" /* 7002 */;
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
