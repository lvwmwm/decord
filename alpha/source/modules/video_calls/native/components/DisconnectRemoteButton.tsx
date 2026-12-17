// Module ID: 14653
// Function ID: 14654
// Name: DisconnectRemoteButton
// Dependencies: [19, 5515, 21, 504, 10045, 8008, 14585, 1114, 14636, 9394, 2]
// Exports: DisconnectRemoteButton

// Module 14653 (DisconnectRemoteButton)
import Fragment from "Fragment" /* 21 */;
import CallsUtils from "CallsUtils" /* 9394 */;
import CallBarActionAll from "CallBarAction" /* 10045 */;
import GameConsoleActionCreators from "GameConsoleActionCreators" /* 14636 */;
import react from "react" /* 19 */;
import GameConsoleStore from "GameConsoleStore" /* 5515 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/video_calls/native/components/DisconnectRemoteButton.tsx");

export function DisconnectRemoteButton(channel) {
  channel = channel.channel;
  const tmp = channel;
  const isSmallSize = channel.isSmallSize;
  let obj = channel(504);
  const items = [GameConsoleStore];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    const obj = { awaitingRemote: null != GameConsoleStore.getAwaitingRemoteSessionInfo(), remoteSessionId: GameConsoleStore.getRemoteSessionId() };
    return obj;
  });
  const remoteSessionId = stateFromStoresObject.remoteSessionId;
  const awaitingRemote = stateFromStoresObject.awaitingRemote;
  const PrimaryActionButton = CallBarActionAll.PrimaryActionButton;
  const intl = tmp(1114).intl;
  return <PrimaryActionButton source={remoteSessionId(awaitingRemote ? 8008 : 14585)} accessibilityLabel={intl.string(tmp(1114).t["6vrfgt"])} isSmallSize={isSmallSize} onPress={function onPress() {
    if (null != remoteSessionId) {
      const obj2 = GameConsoleActionCreators;
      obj2.remoteDisconnect(tmp);
      const obj3 = CallsUtils;
      obj3.handleDisconnect(channel);
    } else {
      const obj = GameConsoleActionCreators;
      obj.disconnectRemote();
    }
  }} />;
}
