// Module ID: 17087
// Function ID: 17088
// Name: AgeNoticeLazy
// Dependencies: [2, 17088, 17089]

// Module 17087 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 17088 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 17089 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
