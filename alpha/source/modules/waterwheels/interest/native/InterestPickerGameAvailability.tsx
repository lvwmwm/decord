// Module ID: 18336
// Function ID: 18337
// Name: InterestPickerGameAvailability
// Dependencies: [6804, 2]
// Exports: isInterestPickerGameAvailable

// Module 18336 (InterestPickerGameAvailability)
import utils from "utils" /* 6804 */;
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
