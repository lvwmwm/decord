// Module ID: 16636
// Function ID: 16637
// Name: AgeNoticeLazy
// Dependencies: [2, 16637, 16638]

// Module 16636 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16637 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16638 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
