// Module ID: 17031
// Function ID: 17032
// Name: AgeNoticeLazy
// Dependencies: [2, 17032, 17033]

// Module 17031 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 17032 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 17033 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
