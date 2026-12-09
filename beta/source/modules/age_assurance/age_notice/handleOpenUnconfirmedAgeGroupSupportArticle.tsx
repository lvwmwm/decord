// Module ID: 16648
// Function ID: 16649
// Name: handleOpenUnconfirmedAgeGroupSupportArticle
// Dependencies: [9846, 5855, 7977, 2194, 2]
// Exports: handleOpenUnconfirmedAgeGroupSupportArticle

// Module 16648 (handleOpenUnconfirmedAgeGroupSupportArticle)
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2194 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7977 */;
import LocationMetadataStore from "LocationMetadataStore" /* 9846 */;
import AgeNoticeConstants from "AgeNoticeConstants" /* 5855 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
({ AGE_NOTICE_AGE_GROUP_SUPPORT_ARTICLE_IDS_BY_COUNTRY: c3, AGE_NOTICE_DEFAULT_ARTICLE_ID: closure_4 } = AgeNoticeConstants);
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/handleOpenUnconfirmedAgeGroupSupportArticle.tsx");

export function handleOpenUnconfirmedAgeGroupSupportArticle() {
  const countryCode = LocationMetadataStore.getCountryCode();
  let tmp2;
  if (null != countryCode) {
    tmp2 = _false[countryCode.alpha2];
  }
  const openUrl = AgeVerificationActionCreatorsDefault.openUrl;
  AgeVerificationActionCreatorsDefault;
  const getArticleURL = HelpdeskUtilsDefault.getArticleURL;
  HelpdeskUtilsDefault;
  if (tmp2 == null) {
    tmp2 = React3;
  }
  openUrl(getArticleURL(tmp2));
}
