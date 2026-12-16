// Module ID: 16870
// Function ID: 16871
// Name: AgeNoticeLazy
// Dependencies: [2, 16871, 16872]

// Module 16870 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16871 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16872 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
