// Module ID: 17212
// Function ID: 17213
// Name: AgeNoticeLazy
// Dependencies: [2, 17213, 17214]

// Module 17212 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 17213 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 17214 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
