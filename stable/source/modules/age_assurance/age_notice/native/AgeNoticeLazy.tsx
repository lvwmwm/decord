// Module ID: 16637
// Function ID: 16638
// Name: AgeNoticeLazy
// Dependencies: [2, 16638, 16639]

// Module 16637 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16638 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16639 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
