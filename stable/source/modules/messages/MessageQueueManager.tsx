// Module ID: 19865
// Function ID: 19866
// Name: MessageQueueManager
// Dependencies: [7533, 6848, 2]

// Module 19865 (MessageQueueManager)
import MessageQueueDefault from "MessageQueue" /* 6848 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7533 */;
import size from "module_2" /* 2 */;

class MessageQueueManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult.actions = { LOGOUT: applyArgumentsResult.handleLogout };
    return applyArgumentsResult;
  }
  handleLogout() {
    const obj = MessageQueueDefault;
    obj.clear();
  }
}
const prototype = MessageQueueManager.prototype;
const messageQueueManager = new MessageQueueManager();
const result = size.fileFinishedImporting("modules/messages/MessageQueueManager.tsx");

export default messageQueueManager;
