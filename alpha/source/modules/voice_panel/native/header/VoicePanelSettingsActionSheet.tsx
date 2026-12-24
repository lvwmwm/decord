// Module ID: 19235
// Function ID: 19236
// Name: VoicePanelSettingsActionSheet
// Dependencies: [19, 21, 5398, 7818, 7161, 7790, 19236, 2]

// Module 19235 (VoicePanelSettingsActionSheet)
import Fragment from "Fragment" /* 21 */;
import BottomSheetModal from "BottomSheetModal" /* 7161 */;
import common_SafeAreaView from "common/SafeAreaView" /* 7790 */;
import Sheet_BottomSheet from "Sheet/BottomSheet" /* 7818 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5398 */;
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
