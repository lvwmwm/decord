// Module ID: 17090
// Function ID: 17091
// Name: AgeNoticeLazy
// Dependencies: [2, 17091, 17092]

// Module 17090 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 17091 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 17092 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
