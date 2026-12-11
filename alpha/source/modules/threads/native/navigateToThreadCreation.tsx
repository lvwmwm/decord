// Module ID: 11485
// Function ID: 11486
// Name: navigateToThreadCreation
// Dependencies: [8268, 5413, 5799, 2]
// Exports: navigateToThreadCreation

// Module 11485 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5413 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8268 */;
import size from "module_2" /* 2 */;

let tmp3;
const transitionToChannel = tmp3(5799);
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
