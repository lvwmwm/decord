// Module ID: 17342
// Function ID: 17343
// Name: AgeNoticeLazy
// Dependencies: [2, 17343, 17344]

// Module 17342 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 17343 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 17344 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
