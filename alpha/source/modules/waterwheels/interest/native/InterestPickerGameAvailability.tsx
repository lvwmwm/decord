// Module ID: 18569
// Function ID: 18570
// Name: InterestPickerGameAvailability
// Dependencies: [6836, 2]
// Exports: isInterestPickerGameAvailable

// Module 18569 (InterestPickerGameAvailability)
import utils from "utils" /* 6836 */;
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
