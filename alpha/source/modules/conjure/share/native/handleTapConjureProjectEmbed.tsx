// Module ID: 12705
// Function ID: 12706
// Name: handleTapConjureProjectEmbed
// Dependencies: [5, 2173, 5453, 12238, 12245, 12706, 2127, 12709, 9807, 12753, 12752, 2]
// Exports: default

// Module 12705 (handleTapConjureProjectEmbed)
import asyncRequire from "asyncRequire" /* 2127 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 5453 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9807 */;
import conjureProjectLinkExpansion from "conjureProjectLinkExpansion" /* 12245 */;
import openConjureMakeYourOwnDefault from "openConjureMakeYourOwn" /* 12753 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationStore from "ApplicationStore" /* 2173 */;
import ConjureSharedProjectStore from "ConjureSharedProjectStore" /* 12238 */;
import size from "module_2" /* 2 */;

let application, c7, c8, project, status;

let obj = function _handleTapConjureProjectEmbed() {
  obj = _asyncToGenerator(async (arg0, value, arg2, arg3, arg4) => {
    let closure_3;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    let closure_4 = arg4;
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_6 = tmp4;
            let closure_5 = tmp;
            project = undefined;
            application = undefined;
            if ("description" !== closure_4) {
              status = status.getStatus(tmp52, tmp53);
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
                  const obj5 = ConjureMobileExperiment;
                  const tmp38 = require;
                  if (obj5.isConjureMobileEnabled("handleTapConjureProjectEmbed")) {
                    if ("make_your_own" !== closure_4) {
                      let type1;
                      if (status != null) {
                        type1 = status.type;
                      }
                      c7 = 1;
                      c8 = 1;
                      const obj6 = { value: tmp38(dependencyMap[6])(dependencyMap[10], dependencyMap.paths), done: false };
                      return obj6;
                    } else {
                      openConjureMakeYourOwnDefault(tmp54.guildId);
                    }
                  }
                } else {
                  if ("guild" === project.install_scope) {
                    if (null != project.guild_id) {
                      application = application.getApplication(tmp52);
                      if (null != application) {
                        c7 = 2;
                        c8 = 1;
                        const obj7 = { value: asyncRequire(dependencyMap[5], dependencyMap.paths), done: false };
                        return obj7;
                      }
                    }
                  }
                  closure_134_1(closure_134_2[7])(closure_0, closure_2.guildId, closure_1, closure_2.channelId);
                }
              }
            } else {
              const obj3 = conjureProjectLinkExpansion;
              const result = obj3.toggleConjureProjectLinkDescription(tmp55, tmp52);
            }
          }
        } else if (1 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            value.default(project, closure_2.guildId, closure_1);
          }
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          obj = { value, done: true };
          return obj;
        } else if (value.openConjureSharedProjectFrame(project, application, closure_2)) {
          c8 = 3;
          return { value: "JSON", done: null };
        }
        c8 = 3;
        return { value: "JSON", done: null };
      } catch (tmp48) {
        c8 = 3;
        throw tmp48;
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
