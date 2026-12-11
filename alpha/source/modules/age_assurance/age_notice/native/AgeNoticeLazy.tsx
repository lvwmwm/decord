// Module ID: 16727
// Function ID: 16728
// Name: AgeNoticeLazy
// Dependencies: [2, 16728, 16729]

// Module 16727 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16728 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16729 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
