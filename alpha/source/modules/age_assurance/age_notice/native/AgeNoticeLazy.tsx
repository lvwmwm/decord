// Module ID: 16873
// Function ID: 16874
// Name: AgeNoticeLazy
// Dependencies: [2, 16874, 16875]

// Module 16873 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16874 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16875 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
