// Module ID: 11418
// Function ID: 11419
// Name: navigateToThreadCreation
// Dependencies: [8209, 5362, 5748, 2]
// Exports: navigateToThreadCreation

// Module 11418 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5362 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8209 */;
import size from "module_2" /* 2 */;

let tmp3;
const transitionToChannel = tmp3(5748);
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
