// Module ID: 16445
// Function ID: 16446
// Name: AgeNoticeLazy
// Dependencies: [2, 16446, 16447]

// Module 16445 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16446 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16447 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
