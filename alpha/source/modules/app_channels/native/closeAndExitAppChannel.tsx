// Module ID: 14284
// Function ID: 14285
// Name: closeAndExitAppChannel
// Dependencies: [5579, 5302, 1071, 5580, 5581, 14285, 14287, 14290, 1100, 2]
// Exports: default

// Module 14284 (closeAndExitAppChannel)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1100 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import useAppChannelClosed from "useAppChannelClosed" /* 14285 */;
import closeFrameDefault from "closeFrame" /* 14287 */;
import getAppChannelExitDestinationDefault from "getAppChannelExitDestination" /* 14290 */;
import FramesStore from "FramesStore" /* 5579 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import size from "module_2" /* 2 */;

let navigation;

const Routes = Constants.Routes;
const makeFrameId = FramesConstants.makeFrameId;
let result = size.fileFinishedImporting("modules/app_channels/native/closeAndExitAppChannel.tsx");

export default function closeAndExitAppChannel(application_id) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let frameId = obj.frameId;
  if (null == frameId) {
    let id;
    const obj6 = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, channelId: null, guildId: null };
    ({ id: obj5.channelId, guild_id: obj5.guildId } = application_id);
    const first = FramesStore.getFramesForSurface(obj6)[0];
    if (null != first) {
      id = first.id;
    } else {
      id = null;
      if (null != application_id.application_id) {
        id = makeFrameId(application_id.application_id, obj6);
      }
    }
    frameId = id;
  }
  if (null != frameId) {
    const obj2 = useAppChannelClosed;
    const result = obj2.markAppChannelExiting(frameId);
    closeFrameDefault(frameId);
  }
  if (true === obj.exit) {
    if (false !== obj.isNavigationScreen) {
      navigation = obj.navigation;
      let canGoBackResult;
      if (navigation != null) {
        canGoBackResult = navigation.canGoBack();
      }
      if (canGoBackResult) {
        const navigation2 = obj.navigation;
        navigation2.goBack();
      }
    }
    const tmp11 = getAppChannelExitDestinationDefault(application_id);
    if (null != tmp11.guildId) {
      if (null != tmp11.channelId) {
        const obj4 = router_utils;
        obj4.transitionToGuild(tmp11.guildId, tmp11.channelId);
      }
    }
    const obj3 = router_utils;
    obj3.transitionTo(Routes.ME);
  }
};
