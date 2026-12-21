// Module ID: 12106
// Function ID: 12107
// Name: PinotLazy
// Dependencies: [2, 12107, 12109, 12117, 12129, 12131]

// Module 12106 (PinotLazy)
import useIsPinotChannelLabelVisible from "useIsPinotChannelLabelVisible" /* 12107 */;
import usePinotMemberNotice from "usePinotMemberNotice" /* 12109 */;
import PinotChannelLabel from "PinotChannelLabel" /* 12117 */;
import PinotMemberNoticeBar from "PinotMemberNoticeBar" /* 12129 */;
import PinotMemberNoticeHeaderArrow from "PinotMemberNoticeHeaderArrow" /* 12131 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/pinot/native/PinotLazy.tsx");
const useIsPinotChannelLabelVisible_export = useIsPinotChannelLabelVisible.useIsPinotChannelLabelVisible;
const usePinotMemberNotice_export = usePinotMemberNotice.usePinotMemberNotice;
const PinotChannelLabel_export = PinotChannelLabel.PinotChannelLabel;
const PinotMemberNoticeBar_export = PinotMemberNoticeBar.PinotMemberNoticeBar;
const PinotMemberNoticeHeaderArrow_export = PinotMemberNoticeHeaderArrow.PinotMemberNoticeHeaderArrow;

export { useIsPinotChannelLabelVisible_export as useIsPinotChannelLabelVisible };
export { usePinotMemberNotice_export as usePinotMemberNotice };
export const getPinotChannelLabelText = PinotChannelLabel.getPinotChannelLabelText;
export { PinotChannelLabel_export as PinotChannelLabel };
export { PinotMemberNoticeBar_export as PinotMemberNoticeBar };
export { PinotMemberNoticeHeaderArrow_export as PinotMemberNoticeHeaderArrow };
