// Module ID: 18921
// Function ID: 18922
// Name: VoicePanelSettingsActionSheet
// Dependencies: [19, 21, 5310, 7723, 7066, 7695, 18922, 2]

// Module 18921 (VoicePanelSettingsActionSheet)
import Fragment from "Fragment" /* 21 */;
import BottomSheetModal from "BottomSheetModal" /* 7066 */;
import common_SafeAreaView from "common/SafeAreaView" /* 7695 */;
import Sheet_BottomSheet from "Sheet/BottomSheet" /* 7723 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let closure_4 = createStyles.createStyles({ wrapper: { gap: 24 } });
const memoResult = react.memo(function VoicePanelSettingsActionSheet(arg0) {
  let channelId;
  let guildId;
  ({ guildId, channelId } = arg0);
  const tmp = closure_4();
  const BottomSheet = Sheet_BottomSheet.BottomSheet;
  const BottomSheetScrollView = BottomSheetModal.BottomSheetScrollView;
  const SafeAreaPaddingView = common_SafeAreaView.SafeAreaPaddingView;
  return <BottomSheet startExpanded scrollable>{null}</BottomSheet>;
});
const result = size.fileFinishedImporting("modules/voice_panel/native/header/VoicePanelSettingsActionSheet.tsx");

export default memoResult;
