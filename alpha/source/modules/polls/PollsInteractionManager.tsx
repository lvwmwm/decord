// Module ID: 20891
// Function ID: 20892
// Name: PollsInteractionManager
// Dependencies: [12500, 7786, 2]

// Module 20891 (PollsInteractionManager)
import PollsInteractionStore from "PollsInteractionStore" /* 12500 */;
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
