// Module ID: 20878
// Function ID: 20879
// Name: PollsInteractionManager
// Dependencies: [12372, 7786, 2]

// Module 20878 (PollsInteractionManager)
import PollsInteractionStore from "PollsInteractionStore" /* 12372 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7786 */;
import size from "module_2" /* 2 */;

const clearAllPollState = PollsInteractionStore.clearAllPollState;
class PollsInteractionManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult.actions = {
      LOGOUT() {
        return clearAllPollState();
      }
    };
    return applyArgumentsResult;
  }
}
const pollsInteractionManager = new PollsInteractionManager();
const result = size.fileFinishedImporting("modules/polls/PollsInteractionManager.tsx");

export default pollsInteractionManager;
