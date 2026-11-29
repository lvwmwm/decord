// Module ID: 16226
// Function ID: 16227
// Name: AgeNoticeLazy
// Dependencies: [2, 16227, 16228]

// Module 16226 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16227 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16228 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
