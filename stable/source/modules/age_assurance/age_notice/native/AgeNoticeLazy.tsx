// Module ID: 16284
// Function ID: 16285
// Name: AgeNoticeLazy
// Dependencies: [2, 16285, 16286]

// Module 16284 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16285 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16286 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
