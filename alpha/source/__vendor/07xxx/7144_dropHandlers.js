// Module ID: 7144
// Function ID: 7145
// Name: dropHandlers
// Dependencies: [7123, 7097, 7129, 7125]
// Exports: dropHandlers

// Module 7144 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 7097 */;
import react_nativeDefault from "react-native" /* 7123 */;
import selectProperties from "selectProperties" /* 7125 */;
import MountRegistry2 from "MountRegistry" /* 7129 */;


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
