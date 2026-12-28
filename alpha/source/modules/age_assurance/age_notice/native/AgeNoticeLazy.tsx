// Module ID: 17233
// Function ID: 17234
// Name: AgeNoticeLazy
// Dependencies: [2, 17234, 17235]

// Module 17233 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 17234 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 17235 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
