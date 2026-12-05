// Module ID: 5876
// Function ID: 5877
// Name: AgeGroup
// Dependencies: [5833, 2]
// Exports: getAgeGroup, useAgeGroup

// Module 5876 (AgeGroup)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5833 */;
import size from "module_2" /* 2 */;

const AgeGroup = { ADULT: "adult", TEEN: "teen", UNVERIFIED: "unverified" };
const result = size.fileFinishedImporting("modules/age_assurance/AgeGroup.tsx");

export { AgeGroup };
export function useAgeGroup() {
  let TEEN;
  const obj = AgeVerificationUtils;
  const isAgeVerified = obj.useIsAgeVerified();
  const obj2 = AgeVerificationUtils;
  if (obj2.useIsVerifiedTeen()) {
    TEEN = tmp2.TEEN;
  } else {
    TEEN = isAgeVerified ? tmp2.ADULT : tmp2.UNVERIFIED;
  }
  return TEEN;
}
export function getAgeGroup() {
  let TEEN;
  const obj = AgeVerificationUtils;
  if (obj.isVerifiedTeen()) {
    TEEN = obj.TEEN;
  } else {
    const tmpResult = AgeVerificationUtils;
    TEEN = tmpResult.isAgeVerified() ? tmp3.ADULT : tmp3.UNVERIFIED;
  }
  return TEEN;
}
