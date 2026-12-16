// Module ID: 19332
// Function ID: 19333
// Name: conjurePreviewOpenDestination
// Dependencies: [19, 5162, 5242, 5252, 1390, 7897, 1071, 5927, 19333, 13990, 5491, 5502, 504, 2]
// Exports: useConjurePreviewOpenDestination

// Module 19332 (conjurePreviewOpenDestination)
import conjureAppChannelNameDefault from "conjureAppChannelName" /* 19333 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import PermissionStore from "PermissionStore" /* 5242 */;
import RelationshipStore from "RelationshipStore" /* 5252 */;
import UserStore from "UserStore" /* 1390 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7897 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_0, closure_8, importDefault;

let c10;
let c9;
({ ChannelTypes: c9, Permissions: c10 } = Constants);
let result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewOpenDestination.tsx");

export function useConjurePreviewOpenDestination(stateFromStores, memo3) {
  let application_id;
  let tmp = application_id;
  let tmp2 = require("useIsConjureProjectLive")(stateFromStores);
  _require = tmp2;
  let tmp3 = _require;
  let obj = require("conjureServerProject");
  const result = obj.conjureServerProjectGuildId(stateFromStores);
  importDefault = result;
  application_id = undefined;
  if (stateFromStores != null) {
    application_id = stateFromStores.application_id;
  }
  if (application_id == null) {
    application_id = null;
  }
  let id;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  if (id == null) {
    id = null;
  }
  let mode;
  if (memo3 != null) {
    mode = memo3.mode;
  }
  let tmp8 = null;
  if ("frame" === mode) {
    tmp8 = null;
    if (memo3.surface === tmp3(tmp[11]).EmbeddedSurfaceType.APP_CHANNEL) {
      tmp8 = memo3;
    }
  }
  let closure_4 = tmp9;
  let id1;
  if (tmp8 != null) {
    const view = tmp8.view;
    if (view != null) {
      id1 = view.id;
    }
  }
  if (id1 == null) {
    id1 = null;
  }
  let appChannel;
  if (tmp8 != null) {
    appChannel = tmp8.appChannel;
  }
  if (appChannel == null) {
    appChannel = null;
  }
  const items = [closure_4, id1, stateFromStores, appChannel, closure_8];
  const items1 = [tmp2, tmp9, result, application_id, id, id1, appChannel];
  const tmp3Result = tmp3(tmp[12]);
  stateFromStores = tmp3Result.useStateFromStores(items, () => {
    let constants;
    let constants2;
    let tmp3;
    const tmp = closure_0;
    if (tmp) {
      const tmp2 = closure_4;
      if (tmp2) {
        if (null != importDefault) {
          if (null != application_id) {
            if (null != id) {
              let id2;
              const publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp18);
              let appChannels;
              if (publishStatus != null) {
                const views = publishStatus.views;
                if (views != null) {
                  appChannels = views.mounts.appChannels;
                }
              }
              if (appChannels == null) {
                appChannels = [];
              }
              closure_0 = tmp17;
              let closure_1 = id1;
              const _Object = Object;
              const values = Object.values(ChannelStore.getMutableGuildChannelsForGuild(tmp3));
              const found = values.filter((type) => {
                const canResult = type.type === constants.GUILD_APP && type.application_id === closure_0 && id1.can(constants2.VIEW_CHANNEL, type);
                return canResult;
              });
              const sorted = found.sort((position, position2) => position.position - position2.position);
              if (null != id1) {
                let closure_2 = appChannels.filter((view) => view.view === closure_1);
                const found1 = sorted.find((item) => {
                  closure_0 = item;
                  return closure_2.some((id) => {
                    let tmp3 = id.id === id.id;
                    if (!tmp3) {
                      const obj = closure_2_0(closure_2_2[7]);
                      const channelName = obj.computeChannelName(tmp2, closure_2_7, closure_2_6);
                      tmp3 = channelName === closure_2_1(closure_2_2[8])(tmp);
                    }
                    return tmp3;
                  });
                });
                id = undefined;
                if (found1 != null) {
                  id = found1.id;
                }
                if (id == null) {
                  id = null;
                }
                id2 = id;
              } else if (null != appChannel) {
                let closure_3 = conjureAppChannelNameDefault(tmp6);
                const found2 = sorted.find((item) => {
                  const obj = closure_2_0(application_id[7]);
                  return obj.computeChannelName(item, stateFromStores, appChannel) === closure_3;
                });
                id1 = undefined;
                if (found2 != null) {
                  id1 = found2.id;
                }
                if (id1 == null) {
                  id1 = null;
                }
                id2 = id1;
              } else {
                const first = sorted[0];
                id2 = undefined;
                if (first != null) {
                  id2 = first.id;
                }
                if (id2 == null) {
                  id2 = null;
                }
              }
              return id2;
            }
          }
        }
      }
    }
    return null;
  }, items1);
  let mode1;
  if (memo3 != null) {
    mode1 = memo3.mode;
  }
  closure_8 = tmp14;
  const items2 = [tmp2, "widget" === mode1, result, stateFromStores];
  return id.useMemo(() => {
    let tmp = null;
    if (closure_0) {
      let obj2;
      const tmp2 = closure_8;
      if (tmp2) {
        obj2 = { type: "profile" };
      } else {
        obj2 = null;
        if (null != importDefault) {
          obj2 = null;
          if (null != stateFromStores) {
            obj2 = { type: "app_channel", guildId: tmp3, channelId: tmp5 };
            const obj = { type: "app_channel", guildId: tmp3, channelId: tmp5 };
          }
        }
      }
      tmp = obj2;
    }
    return tmp;
  }, items2);
}
