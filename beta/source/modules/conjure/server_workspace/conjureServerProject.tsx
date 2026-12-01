// Module ID: 7576
// Function ID: 7577
// Name: conjureServerProject
// Dependencies: [6935, 7577, 7578, 2]
// Exports: conjureProjectRoute, conjureServerProjectGuildId, getConjureServerProjects

// Module 7576 (conjureServerProject)
import ConjureActivity from "ConjureActivity" /* 7577 */;
import conjurePageRoutes from "conjurePageRoutes" /* 7578 */;
import ConjureProjectStore from "ConjureProjectStore" /* 6935 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/conjure/server_workspace/conjureServerProject.tsx");

export function conjureServerProjectGuildId(project) {
  let install_scope;
  if (project != null) {
    install_scope = project.install_scope;
  }
  let result = null;
  if ("guild" === install_scope) {
    const obj = ConjureActivity;
    result = obj.conjureProjectGuildId(project);
  }
  return result;
}
export function getConjureServerProjects(id) {
  let closure_0 = id;
  const items = [...ConjureProjectStore.getOwnedProjects(), ...ConjureProjectStore.getSharedProjects(id)];
  return items.filter((install_scope) => {
    install_scope = undefined;
    if (install_scope != null) {
      install_scope = install_scope.install_scope;
    }
    let result = null;
    if ("guild" === install_scope) {
      const obj = ConjureActivity;
      result = obj.conjureProjectGuildId(install_scope);
    }
    return result === id;
  });
}
export function conjureProjectRoute(arg0) {
  let result1;
  const project = ConjureProjectStore.getProject(arg0);
  let install_scope;
  if (project != null) {
    install_scope = project.install_scope;
  }
  let result = null;
  if ("guild" === install_scope) {
    const obj = ConjureActivity;
    result = obj.conjureProjectGuildId(project);
  }
  if (null != result) {
    const obj3 = conjurePageRoutes;
    result1 = obj3.conjureServerProjectRoute(result, arg0);
  } else {
    const obj2 = conjurePageRoutes;
    result1 = obj2.conjurePageRoute(arg0);
  }
  return result1;
}
