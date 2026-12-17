// Module ID: 11609
// Function ID: 11610
// Name: navigateToThreadCreation
// Dependencies: [8359, 5487, 5886, 2]
// Exports: navigateToThreadCreation

// Module 11609 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5487 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8359 */;
import size from "module_2" /* 2 */;

let tmp3;
const transitionToChannel = tmp3(5886);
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
