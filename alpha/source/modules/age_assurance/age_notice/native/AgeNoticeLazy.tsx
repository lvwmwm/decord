// Module ID: 16909
// Function ID: 16910
// Name: AgeNoticeLazy
// Dependencies: [2, 16910, 16911]

// Module 16909 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16910 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16911 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
