// Module ID: 11330
// Function ID: 11331
// Name: navigateToThreadCreation
// Dependencies: [8238, 5394, 5776, 2]
// Exports: navigateToThreadCreation

// Module 11330 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5394 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8238 */;
import size from "module_2" /* 2 */;

let tmp3;
const transitionToChannel = tmp3(5776);
let result = size.fileFinishedImporting("modules/threads/native/navigateToThreadCreation.tsx");

export function navigateToThreadCreation(channel, Message) {
  const obj = ThreadActionCreatorsDefault;
  const result = obj.openThreadCreationForMobile(channel, undefined, Message);
  const obj2 = NavigationRouteUtils;
  if (!obj2.navigateToCreateThread(channel.guild_id, channel.id)) {
    const tmp3Result = transitionToChannel;
    tmp3Result.transitionToChannel(channel.id);
  }
}
