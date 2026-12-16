// Module ID: 18706
// Function ID: 18707
// Name: InterestPickerGameAvailability
// Dependencies: [6907, 2]
// Exports: isInterestPickerGameAvailable

// Module 18706 (InterestPickerGameAvailability)
import utils from "utils" /* 6907 */;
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
