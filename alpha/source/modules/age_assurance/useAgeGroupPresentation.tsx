// Module ID: 16745
// Function ID: 16746
// Name: useAgeGroupPresentation
// Dependencies: [1071, 8034, 2195, 5898, 5931, 1113, 2]
// Exports: handleOpenAgeGatedContentArticle, handleShowAgeVerification, useAgeGroupValueLabel

// Module 16745 (useAgeGroupPresentation)
import Constants from "Constants" /* 1071 */;
import intl4 from "intl" /* 1113 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2195 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5898 */;
import AgeGroup from "AgeGroup" /* 5931 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8034 */;
import size from "module_2" /* 2 */;

const HelpdeskArticles = Constants.HelpdeskArticles;
let result = size.fileFinishedImporting("modules/age_assurance/useAgeGroupPresentation.tsx");

export function handleOpenAgeGatedContentArticle() {
  const openUrl = AgeVerificationActionCreatorsDefault.openUrl;
  AgeVerificationActionCreatorsDefault;
  const obj = HelpdeskUtilsDefault;
  openUrl(obj.getArticleURL(HelpdeskArticles.AGE_VERIFICATION_LEARN_MORE));
}
export function handleShowAgeVerification() {
  const obj = AgeVerificationActionCreatorsDefault;
  const obj2 = { entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.ACCOUNT_AGE_GROUP };
  const result = obj.showAgeVerificationGetStartedModal(obj2);
}
export function useAgeGroupValueLabel() {
  const obj = AgeGroup;
  const ageGroup = obj.useAgeGroup();
  if (AgeGroup.AgeGroup.ADULT === ageGroup) {
    const intl3 = tmp(1113).intl;
    return intl3.string(intl4.t.XxRj7f);
  } else if (AgeGroup.AgeGroup.TEEN === ageGroup) {
    const intl2 = tmp(1113).intl;
    return intl2.string(intl4.t.sK0dmH);
  } else if (AgeGroup.AgeGroup.UNVERIFIED === ageGroup) {
    const intl = tmp(1113).intl;
    return intl.string(intl4.t.lKDPGA);
  }
}
