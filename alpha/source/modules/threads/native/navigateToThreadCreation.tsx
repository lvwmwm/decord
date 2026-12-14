// Module ID: 11521
// Function ID: 11522
// Name: navigateToThreadCreation
// Dependencies: [8279, 5415, 5802, 2]
// Exports: navigateToThreadCreation

// Module 11521 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5415 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8279 */;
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
