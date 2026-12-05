// Module ID: 11868
// Function ID: 11869
// Name: NsfwServerInviteWarningVariant
// Dependencies: [1071, 5851, 1113, 5876, 5833, 11869, 2]
// Exports: getNsfwServerInviteWarningAgeGroupForError, getNsfwServerInviteWarningVariant, useGatedAgeGroup

// Module 11868 (NsfwServerInviteWarningVariant)
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1113 */;
import AgeVerificationUtils from "AgeVerificationUtils" /* 5833 */;
import getAgeNoticeWarningDescriptions from "getAgeNoticeWarningDescriptions" /* 5851 */;
import AgeGroup2 from "AgeGroup" /* 5876 */;
import size from "module_2" /* 2 */;

const AbortCodes = Constants.AbortCodes;
const result = size.fileFinishedImporting("modules/age_gate/NsfwServerInviteWarningVariant.tsx");

export function getNsfwServerInviteWarningVariant(arg0) {
  let intl;
  let intl2;
  let obj4;
  const obj = getAgeNoticeWarningDescriptions;
  const tmp3 = obj.getAgeNoticeServerDescriptions()[arg0];
  const obj2 = { text: intl.string(intl3.t.FDSSia), joins: false };
  intl = intl3.intl;
  if (AgeGroup2.AgeGroup.ADULT === arg0) {
    const obj3 = { description: tmp3, confirm: obj4, goBackIsPrimary: false };
    obj4 = { text: intl2.string(intl3.t.wVq7uo), joins: true };
    intl2 = tmp(1113).intl;
    return obj3;
  } else if (AgeGroup2.AgeGroup.TEEN === arg0) {
    return { description: tmp3, confirm: obj2, goBackIsPrimary: true };
  } else if (AgeGroup2.AgeGroup.UNVERIFIED === arg0) {
    return { description: tmp3, confirm: obj2, goBackIsPrimary: false };
  }
}
export function useGatedAgeGroup() {
  let TEEN;
  const obj = AgeVerificationUtils;
  const isVerifiedTeen = obj.useIsVerifiedTeen();
  const obj2 = AgeVerificationUtils;
  const isVerifiedAdult = obj2.useIsVerifiedAdult();
  const AgeGroup = AgeGroup2.AgeGroup;
  if (isVerifiedTeen) {
    TEEN = AgeGroup.TEEN;
  } else {
    TEEN = isVerifiedAdult ? AgeGroup.ADULT : AgeGroup.UNVERIFIED;
  }
  return TEEN;
}
export function getNsfwServerInviteWarningAgeGroupForError(arg0) {
  let UNVERIFIED;
  let tmp3;
  if (AbortCodes.UNDER_MINIMUM_AGE === arg0) {
    UNVERIFIED = AgeGroup2.AgeGroup.TEEN;
    tmp3 = require;
  } else if (tmp.AGE_GROUP_UNVERIFIED === arg0) {
    tmp3 = require;
    UNVERIFIED = AgeGroup2.AgeGroup.UNVERIFIED;
  } else {
    return null;
  }
  let tmp7 = null;
  const tmp3Result = tmp3(11869);
  if (tmp3Result.getIsInviteAcceptAgeGroupErrorsEnabled("invite_accept_error")) {
    tmp7 = UNVERIFIED;
  }
  return tmp7;
}
