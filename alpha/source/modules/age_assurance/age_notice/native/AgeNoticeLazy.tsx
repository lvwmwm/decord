// Module ID: 16512
// Function ID: 16513
// Name: AgeNoticeLazy
// Dependencies: [2, 16513, 16514]

// Module 16512 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16513 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16514 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
