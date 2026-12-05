// Module ID: 16587
// Function ID: 16588
// Name: AgeNoticeLazy
// Dependencies: [2, 16588, 16589]

// Module 16587 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16588 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16589 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
