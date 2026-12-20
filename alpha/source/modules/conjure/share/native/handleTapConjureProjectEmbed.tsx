// Module ID: 12662
// Function ID: 12663
// Name: handleTapConjureProjectEmbed
// Dependencies: [5, 5453, 12195, 12202, 12663, 9807, 12708, 12707, 2127, 2]
// Exports: default

// Module 12662 (handleTapConjureProjectEmbed)
import ConjureProjectStore2 from "ConjureProjectStore" /* 5453 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9807 */;
import conjureProjectLinkExpansion from "conjureProjectLinkExpansion" /* 12202 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 12663 */;
import openConjureMakeYourOwnDefault from "openConjureMakeYourOwn" /* 12708 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConjureSharedProjectStore from "ConjureSharedProjectStore" /* 12195 */;
import size from "module_2" /* 2 */;

let closure_5, project, status;

let obj = function _handleTapConjureProjectEmbed() {
  obj = _asyncToGenerator(async (arg0, arg1, arg2, arg3, arg4) => {
    let closure_0 = arg0;
    let guildId = arg1;
    let closure_2 = arg2;
    let closure_3 = arg3;
    let closure_4 = arg4;
    let c6 = 0;
    let c7 = 0;
    return (async (arg0, value, arg2, arg3, arg4) => {
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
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
              return { value, done: true };
            } else {
              closure_5 = tmp3;
              closure_0 = guildId;
              guildId = closure_2;
              project = undefined;
              if ("description" !== closure_4) {
                status = status.getStatus(tmp33, tmp34);
                let type;
                if (status != null) {
                  type = status.type;
                }
                project = null;
                if ("ready" === type) {
                  project = project.getProject(status.projectId);
                }
                if (null != project) {
                  if ("preview" !== closure_4) {
                    const obj3 = ConjureMobileExperiment;
                    const tmp23 = require;
                    if (obj3.isConjureMobileEnabled("handleTapConjureProjectEmbed")) {
                      if ("make_your_own" !== closure_4) {
                        let type1;
                        if (status != null) {
                          type1 = status.type;
                        }
                        c6 = 1;
                        c7 = 1;
                        const obj6 = { value: tmp23(dependencyMap[8])(dependencyMap[7], dependencyMap.paths), done: false };
                        return obj6;
                      } else {
                        openConjureMakeYourOwnDefault(closure_2.guildId);
                      }
                    }
                  } else {
                    openConjureAppProfileSheetDefault(closure_0, closure_2.guildId, guildId, closure_2.channelId);
                  }
                }
              } else {
                const obj2 = conjureProjectLinkExpansion;
                const result = obj2.toggleConjureProjectLinkDescription(tmp36, tmp33);
              }
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            return { value, done: true };
          } else {
            value.default(project, guildId.guildId, closure_0);
          }
          c7 = 3;
          return { value: "JSON", done: null };
        } catch (tmp29) {
          c7 = 3;
          throw tmp29;
        }
      }
    })();
  });
  return obj(...arguments);
};
const canRemixProject = ConjureProjectStore2.canRemixProject;
let result = size.fileFinishedImporting("modules/conjure/share/native/handleTapConjureProjectEmbed.tsx");

export default function handleTapConjureProjectEmbed() {
  return obj(...arguments);
};
