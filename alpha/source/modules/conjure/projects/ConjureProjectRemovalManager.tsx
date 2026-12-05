// Module ID: 20102
// Function ID: 20103
// Name: ConjureProjectRemovalManager
// Dependencies: [7562, 572, 2]

// Module 20102 (ConjureProjectRemovalManager)
import DispatcherDefault from "Dispatcher" /* 572 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7562 */;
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
