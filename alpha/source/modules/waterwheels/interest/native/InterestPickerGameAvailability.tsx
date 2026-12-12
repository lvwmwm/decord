// Module ID: 18609
// Function ID: 18610
// Name: InterestPickerGameAvailability
// Dependencies: [6837, 2]
// Exports: isInterestPickerGameAvailable

// Module 18609 (InterestPickerGameAvailability)
import utils from "utils" /* 6837 */;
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
