// Module ID: 17363
// Function ID: 17364
// Name: AgeNoticeLazy
// Dependencies: [2, 17364, 17365]

// Module 17363 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 17364 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 17365 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
