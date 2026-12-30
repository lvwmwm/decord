// Module ID: 17056
// Function ID: 17057
// Name: setRunsInBackground
// Dependencies: [5579, 1196, 6084, 1071, 5582, 5580, 16985, 12177, 10108, 12185, 2]

// Module 17056 (setRunsInBackground)
import Constants2 from "Constants" /* 1071 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5582 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10108 */;
import validateConjureAppFrameDefault from "validateConjureAppFrame" /* 12177 */;
import frameRunsInBackgroundDefault from "frameRunsInBackground" /* 12185 */;
import FramesStore from "FramesStore" /* 5579 */;
import UnsyncedUserSettingsStore from "UnsyncedUserSettingsStore" /* 1196 */;
import Constants from "Constants" /* 6084 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 16985 */;
import size from "module_2" /* 2 */;

let RPC_AUTHENTICATED_SCOPE;
let RPC_EMBEDDED_APP_SCOPE;
let RPC_SCOPE_CONFIG;
let items;
({ RPC_AUTHENTICATED_SCOPE, RPC_EMBEDDED_APP_SCOPE, RPC_SCOPE_CONFIG } = Constants);
const RPCCommands = Constants2.RPCCommands;
const ActivityPanelModes = ActivityPanelConstants.ActivityPanelModes;
const FrameIntent = FramesConstants.FrameIntent;
let obj = {};
const SET_RUNS_IN_BACKGROUND = RPCCommands.SET_RUNS_IN_BACKGROUND;
const obj2 = {
  scope: { [RPC_SCOPE_CONFIG.ANY]: items },
  handler(args) {
    const enabled = args.args.enabled;
    const frame = validateConjureAppFrameDefault(args.socket).frame;
    const obj = FramesActionCreatorsDefault;
    const result = obj.setFrameRunsInBackground(frame.id, enabled);
    let tmpResultResult = enabled;
    if (!tmpResultResult) {
      const tmpResult = frameRunsInBackgroundDefault;
      tmpResultResult = tmpResult(FramesStore.getFrame(frame.id), UnsyncedUserSettingsStore);
    }
    if (!tmpResultResult) {
      tmpResultResult = frame.intent !== FrameIntent.INLINE;
    }
    if (!tmpResultResult) {
      tmpResultResult = frame.data.activityPanelMode !== ActivityPanelModes.PIP;
    }
    if (!tmpResultResult) {
      const mainFrame = FramesStore.getMainFrame();
      let id;
      if (mainFrame != null) {
        id = mainFrame.id;
      }
      tmpResultResult = id !== frame.id;
    }
    if (!tmpResultResult) {
      const tmpResult2 = FramesActionCreatorsDefault;
      tmpResult2.demoteMainFrame(frame.id);
    }
    return { enabled };
  }
};
items = [RPC_EMBEDDED_APP_SCOPE, RPC_AUTHENTICATED_SCOPE];
obj[SET_RUNS_IN_BACKGROUND] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.SET_RUNS_IN_BACKGROUND, obj2);
let result = size.fileFinishedImporting("modules/rpc/native/server/commands/setRunsInBackground.tsx");

export default obj;
