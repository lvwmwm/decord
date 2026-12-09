// Module ID: 16684
// Function ID: 16685
// Name: AgeNoticeLazy
// Dependencies: [2, 16685, 16686]

// Module 16684 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16685 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16686 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
