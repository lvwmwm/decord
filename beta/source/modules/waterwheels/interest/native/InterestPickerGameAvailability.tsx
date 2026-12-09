// Module ID: 18460
// Function ID: 18461
// Name: InterestPickerGameAvailability
// Dependencies: [6780, 2]
// Exports: isInterestPickerGameAvailable

// Module 18460 (InterestPickerGameAvailability)
import utils from "utils" /* 6780 */;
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
