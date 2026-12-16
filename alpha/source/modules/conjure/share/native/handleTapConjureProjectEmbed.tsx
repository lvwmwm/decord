// Module ID: 12533
// Function ID: 12534
// Name: handleTapConjureProjectEmbed
// Dependencies: [5, 5489, 12001, 12007, 9809, 12534, 12537, 2126, 2]
// Exports: default

// Module 12533 (handleTapConjureProjectEmbed)
import ConjureProjectStore2 from "ConjureProjectStore" /* 5489 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9809 */;
import conjureProjectLinkExpansion from "conjureProjectLinkExpansion" /* 12007 */;
import openConjureMakeYourOwnDefault from "openConjureMakeYourOwn" /* 12534 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConjureSharedProjectStore from "ConjureSharedProjectStore" /* 12001 */;
import size from "module_2" /* 2 */;

let c6, c7, project, status;

let obj = function _handleTapConjureProjectEmbed() {
  obj = _asyncToGenerator(async (arg0, value, arg2, arg3, arg4) => {
    let closure_3;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    let closure_4 = arg4;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            let closure_5 = tmp3;
            closure_0 = closure_1;
            closure_1 = closure_2;
            project = undefined;
            if ("description" !== closure_4) {
              status = status.getStatus(tmp28, tmp29);
              let type;
              if (status != null) {
                type = status.type;
              }
              project = null;
              if ("ready" === type) {
                project = project.getProject(status.projectId);
              }
              if (null != project) {
                const obj3 = ConjureMobileExperiment;
                const tmp18 = require;
                if (obj3.isConjureMobileEnabled("handleTapConjureProjectEmbed")) {
                  if ("make_your_own" !== tmp32) {
                    let type1;
                    if (status != null) {
                      type1 = status.type;
                    }
                    c6 = 1;
                    c7 = 1;
                    const obj6 = { value: tmp18(dependencyMap[7])(dependencyMap[6], dependencyMap.paths), done: false };
                    return obj6;
                  } else {
                    openConjureMakeYourOwnDefault(tmp30);
                  }
                }
              }
            } else {
              const obj2 = conjureProjectLinkExpansion;
              const result = obj2.toggleConjureProjectLinkDescription(tmp31, tmp28);
            }
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          value.default(project, closure_1, closure_0);
        }
        c7 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp24) {
        c7 = 3;
        throw tmp24;
      }
    }
  });
  return obj(...arguments);
};
const canRemixProject = ConjureProjectStore2.canRemixProject;
let result = size.fileFinishedImporting("modules/conjure/share/native/handleTapConjureProjectEmbed.tsx");

export default function handleTapConjureProjectEmbed() {
  return obj(...arguments);
};
