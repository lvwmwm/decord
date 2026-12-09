// Module ID: 16635
// Function ID: 16636
// Name: AgeNoticeLazy
// Dependencies: [2, 16636, 16637]

// Module 16635 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16636 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16637 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
