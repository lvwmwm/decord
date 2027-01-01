// Module ID: 5554
// Function ID: 5555
// Name: conjureServerProject
// Dependencies: [5552, 5555, 5556, 2]
// Exports: conjureProjectRoute, conjureServerProjectGuildId, getConjureServerProjects

// Module 5554 (conjureServerProject)
import ConjureActivity from "ConjureActivity" /* 5555 */;
import conjurePageRoutes from "conjurePageRoutes" /* 5556 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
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
export function getConjureServerProjects(item) {
  let closure_0 = item;
  const items = [...ConjureProjectStore.getOwnedProjects(), ...ConjureProjectStore.getSharedProjects(item)];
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
    return result === item;
  });
}
export function conjureProjectRoute(projectId) {
  let result1;
  const project = ConjureProjectStore.getProject(projectId);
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
    result1 = obj3.conjureServerProjectRoute(result, projectId);
  } else {
    const obj2 = conjurePageRoutes;
    result1 = obj2.conjurePageRoute(projectId);
  }
  return result1;
}
