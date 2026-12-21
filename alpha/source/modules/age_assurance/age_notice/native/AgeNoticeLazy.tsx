// Module ID: 17095
// Function ID: 17096
// Name: AgeNoticeLazy
// Dependencies: [2, 17096, 17097]

// Module 17095 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 17096 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 17097 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
