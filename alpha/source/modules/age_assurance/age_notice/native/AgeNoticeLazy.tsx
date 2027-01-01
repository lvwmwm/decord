// Module ID: 17377
// Function ID: 17378
// Name: AgeNoticeLazy
// Dependencies: [2, 17378, 17379]

// Module 17377 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 17378 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 17379 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
