// Module ID: 17210
// Function ID: 17211
// Name: AgeNoticeLazy
// Dependencies: [2, 17211, 17212]

// Module 17210 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 17211 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 17212 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
