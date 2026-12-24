// Module ID: 17224
// Function ID: 17225
// Name: AgeNoticeLazy
// Dependencies: [2, 17225, 17226]

// Module 17224 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 17225 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 17226 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
