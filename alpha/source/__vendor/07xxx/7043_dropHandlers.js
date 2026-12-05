// Module ID: 7043
// Function ID: 7044
// Name: dropHandlers
// Dependencies: [7022, 6996, 7028, 7024]
// Exports: dropHandlers

// Module 7043 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 6996 */;
import react_nativeDefault from "react-native" /* 7022 */;
import selectProperties from "selectProperties" /* 7024 */;
import MountRegistry2 from "MountRegistry" /* 7028 */;


export function dropHandlers(attachedGestures) {
  attachedGestures = attachedGestures.attachedGestures;
  for (const item10006 of attachedGestures) {
    let obj = react_nativeDefault;
    let dropGestureHandlerResult = obj.dropGestureHandler(item10006.handlerTag);
    let obj2 = handlerIDToTag;
    let unregisterHandlerResult = obj2.unregisterHandler(item10006.handlerTag, item10006.config.testId);
    let MountRegistry = MountRegistry2.MountRegistry;
    let gestureWillUnmountResult = MountRegistry.gestureWillUnmount(item10006);
    continue;
  }
  const obj3 = selectProperties;
  const result = obj3.scheduleFlushOperations();
}
