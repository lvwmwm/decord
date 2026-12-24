// Module ID: 11946
// Function ID: 11947
// Name: navigateToThreadCreation
// Dependencies: [8448, 5543, 5965, 2]
// Exports: navigateToThreadCreation

// Module 11946 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8448 */;
import size from "module_2" /* 2 */;

let tmp3;
const transitionToChannel = tmp3(5965);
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
