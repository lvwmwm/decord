// Module ID: 11497
// Function ID: 11498
// Name: navigateToThreadCreation
// Dependencies: [8273, 5417, 5802, 2]
// Exports: navigateToThreadCreation

// Module 11497 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5417 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8273 */;
import size from "module_2" /* 2 */;

let tmp3;
const transitionToChannel = tmp3(5802);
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
