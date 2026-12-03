// Module ID: 20258
// Function ID: 20259
// Name: ConjureProjectRemovalManager
// Dependencies: [7522, 572, 2]

// Module 20258 (ConjureProjectRemovalManager)
import DispatcherDefault from "Dispatcher" /* 572 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7522 */;
import size from "module_2" /* 2 */;

function handleProjectUpdate(removed) {
  if (removed.removed) {
    const obj2 = { type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: tmp };
    const obj = DispatcherDefault;
    obj.dispatch(obj2);
  }
}
class ConjureProjectRemovalManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    const obj = { CONJURE_PROJECT_UPDATE: handleProjectUpdate };
    applyArgumentsResult.actions = obj;
    return applyArgumentsResult;
  }
}
const conjureProjectRemovalManager = new ConjureProjectRemovalManager();
const result = size.fileFinishedImporting("modules/conjure/projects/ConjureProjectRemovalManager.tsx");

export default conjureProjectRemovalManager;
