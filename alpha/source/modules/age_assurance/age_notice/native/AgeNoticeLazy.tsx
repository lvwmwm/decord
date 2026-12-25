// Module ID: 17225
// Function ID: 17226
// Name: AgeNoticeLazy
// Dependencies: [2, 17226, 17227]

// Module 17225 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 17226 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 17227 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
