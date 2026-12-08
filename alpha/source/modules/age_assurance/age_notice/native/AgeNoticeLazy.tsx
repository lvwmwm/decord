// Module ID: 16649
// Function ID: 16650
// Name: AgeNoticeLazy
// Dependencies: [2, 16650, 16651]

// Module 16649 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16650 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16651 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
