// Module ID: 16786
// Function ID: 16787
// Name: handleOpenUnconfirmedAgeGroupSupportArticle
// Dependencies: [9919, 5907, 8039, 2195, 2]
// Exports: handleOpenUnconfirmedAgeGroupSupportArticle

// Module 16786 (handleOpenUnconfirmedAgeGroupSupportArticle)
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2195 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8039 */;
import LocationMetadataStore from "LocationMetadataStore" /* 9919 */;
import AgeNoticeConstants from "AgeNoticeConstants" /* 5907 */;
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
