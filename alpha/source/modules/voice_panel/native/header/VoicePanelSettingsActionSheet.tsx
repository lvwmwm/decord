// Module ID: 19221
// Function ID: 19222
// Name: VoicePanelSettingsActionSheet
// Dependencies: [19, 21, 5396, 7816, 7159, 7788, 19222, 2]

// Module 19221 (VoicePanelSettingsActionSheet)
import Fragment from "Fragment" /* 21 */;
import BottomSheetModal from "BottomSheetModal" /* 7159 */;
import common_SafeAreaView from "common/SafeAreaView" /* 7788 */;
import Sheet_BottomSheet from "Sheet/BottomSheet" /* 7816 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5396 */;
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
