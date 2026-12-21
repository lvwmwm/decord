// Module ID: 12709
// Function ID: 12710
// Name: openConjureAppProfileSheet
// Dependencies: [5, 2173, 5203, 5453, 12238, 5736, 12710, 2127, 12706, 5391, 2]
// Exports: default

// Module 12709 (openConjureAppProfileSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import utils_FunctionUtils from "utils/FunctionUtils" /* 5391 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationStore from "ApplicationStore" /* 2173 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5203 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5453 */;
import ConjureSharedProjectStore from "ConjureSharedProjectStore" /* 12238 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let closure_7, closure_8;

function openSheet(applicationId, guildId, ticket, channelId) {
  obj = ActionSheetActionCreatorsDefault;
  const obj2 = { applicationId, guildId, channelId, ticket };
  obj.openLazy(asyncRequire(12710, dependencyMap.paths), ConjureAppProfileSheet, obj2);
}
let obj = function _openLiveOrSheet() {
  let paths;
  obj = _asyncToGenerator(async (arg0, arg1, guildId, arg3, arg4) => {
    let closure_6;
    let closure_0 = arg0;
    const id = arg1;
    let closure_3 = arg3;
    let closure_4 = arg4;
    let c9 = 0;
    let c10 = 0;
    return (async (arg0, value, arg2, arg3, arg4) => {
      if (c10 === 2) {
        c10 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c10 = 2;
          if (0 === c9) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c10 = 3;
              return { value, done: true };
            } else {
              closure_8 = tmp;
              closure_7 = tmp2;
              channelId = undefined;
              let channelId2 = closure_4;
              if (closure_4 == null) {
                channelId2 = channelId.getChannelId();
              }
              let c5 = channelId2;
              if (channelId2 == null) {
                c5 = null;
              }
              channelId = c5;
              c9 = 1;
              c10 = 1;
              const obj4 = { value: require("asyncRequire")(paths[8], paths.paths), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c10 = 3;
            return { value, done: true };
          } else {
            obj = { guildId, channelId };
            if (!value.openConjureSharedProjectFrame(closure_0, id, obj)) {
              closure_136_9(id.id, guildId, closure_3, closure_4);
            }
            c10 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp24) {
          c10 = 3;
          throw tmp24;
        }
      }
    })();
  });
  return obj(...arguments);
};
const ConjureAppProfileSheet = "ConjureAppProfileSheet";
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/openConjureAppProfileSheet.tsx");

export default function openConjureAppProfileSheet(applicationId, guildId, ticket, channelId) {
  function openLiveOrSheet() {
    return obj(...arguments);
  }
  const status = ConjureSharedProjectStore.getStatus(applicationId, ticket);
  let type;
  if (status != null) {
    type = status.type;
  }
  let project = null;
  if ("ready" === type) {
    project = ConjureProjectStore.getProject(status.projectId);
  }
  const application = ApplicationStore.getApplication(applicationId);
  let install_scope;
  if (project != null) {
    install_scope = project.install_scope;
  }
  if ("guild" === install_scope) {
    if (null != project.guild_id) {
      if (null != application) {
        obj = utils_FunctionUtils;
        obj.ignoreErrors(openLiveOrSheet(project, application, guildId, ticket, channelId));
      }
    }
  }
  const obj2 = ActionSheetActionCreatorsDefault;
  const obj3 = { applicationId, guildId, channelId, ticket };
  obj2.openLazy(asyncRequire(12710, dependencyMap.paths), ConjureAppProfileSheet, obj3);
};
export const CONJURE_APP_PROFILE_SHEET_KEY = "ConjureAppProfileSheet";
