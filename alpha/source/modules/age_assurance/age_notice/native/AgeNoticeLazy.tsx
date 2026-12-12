// Module ID: 16775
// Function ID: 16776
// Name: AgeNoticeLazy
// Dependencies: [2, 16776, 16777]

// Module 16775 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16776 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16777 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
