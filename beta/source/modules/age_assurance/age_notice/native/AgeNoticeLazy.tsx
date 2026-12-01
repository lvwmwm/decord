// Module ID: 16227
// Function ID: 16228
// Name: AgeNoticeLazy
// Dependencies: [2, 16228, 16229]

// Module 16227 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16228 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16229 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
