// Module ID: 20721
// Function ID: 20722
// Name: PollsInteractionManager
// Dependencies: [11954, 7715, 2]

// Module 20721 (PollsInteractionManager)
import PollsInteractionStore from "PollsInteractionStore" /* 11954 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7715 */;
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
