// Module ID: 14928
// Function ID: 14929
// Name: DisconnectRemoteButton
// Dependencies: [19, 5588, 21, 504, 10152, 8096, 14860, 1114, 14911, 9501, 2]
// Exports: DisconnectRemoteButton

// Module 14928 (DisconnectRemoteButton)
import Fragment from "Fragment" /* 21 */;
import CallsUtils from "CallsUtils" /* 9501 */;
import CallBarActionAll from "CallBarAction" /* 10152 */;
import GameConsoleActionCreators from "GameConsoleActionCreators" /* 14911 */;
import react from "react" /* 19 */;
import GameConsoleStore from "GameConsoleStore" /* 5588 */;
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
  return <PrimaryActionButton source={remoteSessionId(awaitingRemote ? 8096 : 14860)} accessibilityLabel={intl.string(tmp(1114).t["6vrfgt"])} isSmallSize={isSmallSize} onPress={function onPress() {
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
