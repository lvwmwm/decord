// Module ID: 19153
// Function ID: 19154
// Name: useConjureDeepLinkAction
// Dependencies: [19, 5093, 5115, 5176, 5423, 7827, 1071, 10846, 504, 10873, 7851, 19154, 1113, 4381, 19155, 2]
// Exports: default

// Module 19153 (useConjureDeepLinkAction)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 5423 */;
import conjureAppInServer from "conjureAppInServer" /* 7851 */;
import useConjurePublishAction from "useConjurePublishAction" /* 10846 */;
import openConjureDestination from "openConjureDestination" /* 10873 */;
import conjurePinnableProject from "conjurePinnableProject" /* 19154 */;
import react_mod from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5093 */;
import GuildStore from "GuildStore" /* 5115 */;
import PermissionStore from "PermissionStore" /* 5176 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7827 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureProjectStore = ConjureProjectStore2;
let _require;

let react = react_mod;
const canPublishProject = ConjureProjectStore2.canPublishProject;
const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/conjure/destinations/useConjureDeepLinkAction.tsx");

export default function useConjureDeepLinkAction(projectId, arg1) {
  let guildId;
  _require = projectId;
  let type = arg1;
  let obj = react;
  const tmp = _require;
  const context = react.useContext(require("useConjurePublishAction").ConjurePublishActionContext);
  const tmp2 = guildId;
  guildId = undefined;
  if (context != null) {
    guildId = context.guildId;
  }
  if (guildId == null) {
    guildId = null;
  }
  const items = [ConjureProjectStore, ConjurePublishStatusStore, ChannelStore, GuildStore, PermissionStore];
  const items1 = [projectId, arg1, guildId];
  const tmpResult = tmp(tmp2[8]);
  const value = tmpResult.useStateFromStoresObject(items, () => {
    let obj11;
    let obj12;
    let obj16;
    let obj17;
    let obj20;
    let obj21;
    let obj23;
    let obj24;
    let obj28;
    let obj29;
    let obj32;
    let obj34;
    let obj35;
    let obj41;
    let obj42;
    let obj46;
    let obj87;
    if ("overlay" === type.type) {
      let obj3;
      const obj43 = openConjureDestination;
      if (obj43.canOpenConjureOverlay()) {
        obj3 = { kind: "destination", destination: { type: "overlay" } };
        const obj2 = { kind: "destination", destination: { type: "overlay" } };
      } else {
        obj3 = { kind: "unavailable" };
      }
      return { value: obj3 };
    } else if (null == projectId) {
      return { value: "patch_notes" === type.type ? { kind: "hidden" } : { kind: "unavailable" } };
    } else {
      const project = ConjureProjectStore.getProject(tmp32);
      type = tmp.type;
      if ("app_channel" !== type) {
        if ("voice_channel" !== type) {
          if ("profile_widget" === type) {
            let obj8;
            if (null == project) {
              obj8 = { value: { kind: "unavailable" } };
              const obj7 = { value: { kind: "unavailable" } };
            } else {
              let tmp23;
              if ("guild" === project.install_scope) {
                const guild_id2 = project.guild_id;
                tmp23 = guild_id2;
              }
              obj8 = { value: obj11 };
              obj11 = { kind: "destination", destination: obj12 };
              obj12 = { type: "profile_widget", guildId: tmp23, applicationId: project.application_id };
            }
            return obj8;
          } else if ("bot_dm" === type) {
            let obj15;
            if (null == project) {
              obj15 = { value: { kind: "unavailable" } };
              const obj13 = { value: { kind: "unavailable" } };
            } else {
              obj15 = { value: obj16 };
              obj16 = { kind: "destination", destination: obj17 };
              obj17 = { type: "bot_dm", botUserId: obj32.conjureProductionBotUserId(project) };
              obj32 = conjureAppInServer;
            }
            return obj15;
          } else if ("activity" === type) {
            let obj19;
            if (null == project) {
              obj19 = { value: { kind: "unavailable" } };
              const obj18 = { value: { kind: "unavailable" } };
            } else {
              obj19 = { value: obj20 };
              obj20 = { kind: "destination", destination: obj21 };
              obj21 = { type: "activity", applicationId: project.application_id };
            }
            return obj19;
          } else if ("automod" === type) {
            if (null != project) {
              if ("guild" === project.install_scope) {
                if (null != project.guild_id) {
                  const guild = GuildStore.getGuild(project.guild_id);
                  if (null != guild) {
                    let obj25;
                    if (PermissionStore.can(Permissions.MANAGE_GUILD, guild)) {
                      const obj22 = { value: obj23 };
                      obj23 = { kind: "destination", destination: obj24 };
                      obj25 = obj22;
                      obj24 = { type: "automod", guildId: project.guild_id };
                    }
                    return obj25;
                  }
                  obj25 = { value: { kind: "unavailable" } };
                }
              }
            }
            return { value: { kind: "unavailable" } };
          } else if ("server" === type) {
            if (null != project) {
              if ("guild" === project.install_scope) {
                if (null != project.guild_id) {
                  let obj27;
                  if (null != GuildStore.getGuild(project.guild_id)) {
                    obj27 = { value: obj28 };
                    obj28 = { kind: "destination", destination: obj29 };
                    obj29 = { type: "server", guildId: project.guild_id };
                  }
                  return obj27;
                }
              }
            }
            obj27 = { value: { kind: "unavailable" } };
            const obj30 = { value: { kind: "unavailable" } };
          } else if ("rail_pin" === type) {
            const publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp32);
            let views;
            if (publishStatus != null) {
              views = publishStatus.views;
            }
            const tmp13 = null != views && publishStatus.views.views.length > 0;
            const obj9 = openConjureDestination;
            if (obj9.canPinConjureAppToRail()) {
              let obj36;
              const obj10 = conjurePinnableProject;
              if (obj10.canPinConjureProjectToRail(project, tmp13)) {
                let obj33;
                if (null == project) {
                  obj33 = { value: { kind: "unavailable" } };
                  const obj31 = { value: { kind: "unavailable" } };
                } else {
                  obj33 = { value: obj34 };
                  obj34 = { kind: "destination", destination: obj35 };
                  obj35 = { type: "rail_pin", projectId: null, projectName: null };
                  ({ id: obj14.projectId, name: obj14.projectName } = project);
                }
                obj36 = obj33;
              }
              return obj36;
            }
            obj36 = { value: { kind: "unavailable" } };
          } else if ("patch_notes" === type) {
            const publishStatus1 = ConjurePublishStatusStore.getPublishStatus(tmp32);
            let found;
            if (publishStatus1 != null) {
              const patchNotesSent = publishStatus1.patchNotesSent;
              if (patchNotesSent != null) {
                found = patchNotesSent.find((publishedRevision) => publishedRevision.publishedRevision === revision.revision);
              }
            }
            if (found == null) {
              found = null;
            }
            if (null != found) {
              const obj37 = { value: obj38 };
              return obj37;
            } else {
              if (null != project) {
                if ("guild" === project.install_scope) {
                  if (canPublishProject(project)) {
                    let publishedRevision;
                    const revision = tmp.revision;
                    if (publishStatus1 != null) {
                      publishedRevision = publishStatus1.publishedRevision;
                    }
                    if (revision === publishedRevision) {
                      let obj40;
                      let guild_id = project.guild_id;
                      if (guild_id == null) {
                        let publishGuildIdResult = null;
                        if (null != guildId) {
                          const obj = useConjurePublishAction;
                          publishGuildIdResult = obj.publishGuildId(project, tmp6);
                        }
                        guild_id = publishGuildIdResult;
                      }
                      if (null == guild_id) {
                        obj40 = { value: { kind: "hidden" } };
                        const obj39 = { value: { kind: "hidden" } };
                      } else {
                        obj40 = { value: obj41 };
                        obj41 = { kind: "patch_notes_offer", editorProps: obj42 };
                        obj42 = { projectId, guildId: guild_id, applicationId: null, projectName: null, publishedRevision: type.revision };
                        ({ application_id: obj4.applicationId, name: obj4.projectName } = project);
                      }
                      return obj40;
                    }
                  }
                }
              }
              return { value: { kind: "hidden" } };
            }
          }
        }
      }
      const channel = ChannelStore.getChannel(tmp.channelId);
      let guild_id1;
      if (channel != null) {
        guild_id1 = channel.guild_id;
      }
      if (guild_id1 == null) {
        let guild_id3;
        if (project != null) {
          guild_id3 = project.guild_id;
        }
        guild_id1 = guild_id3;
      }
      if (guild_id1 == null) {
        guild_id1 = null;
      }
      if (null != channel) {
        if (null != guild_id1) {
          let obj88;
          if (PermissionStore.can(Permissions.VIEW_CHANNEL, channel)) {
            const obj45 = { value: obj46 };
            obj46 = { kind: "destination", destination: obj87 };
            obj88 = obj45;
            obj87 = { type: type.type, guildId: guild_id1, channelId: type.channelId };
          }
          return obj88;
        }
      }
      obj88 = { value: { kind: "unavailable" } };
    }
  }, items1).value;
  react = value;
  const items2 = [value];
  return obj.useMemo(() => {
    let intl;
    const kind = react.kind;
    if ("destination" === kind) {
      return {
        status: "ready",
        onPress() {
            const obj = projectId(guildId[9]);
            return obj.openConjureDestination(closure_1_3.destination);
          }
      };
    } else if ("patch_notes_offer" === kind) {
      return {
        status: "ready",
        onPress() {
            const obj = projectId(guildId[9]);
            return obj.openConjurePatchNotesEditor(closure_1_3.editorProps);
          }
      };
    } else if ("patch_notes_sent" === kind) {
      let obj = {
        status: "ready",
        muted: true,
        labelOverride: intl.formatToPlainString(_modDef4381["35VEu5"], obj4),
        onPress() {
            const obj = projectId(guildId[14]);
            return obj.openConjureSentPatchNotes(closure_1_3.sent);
          }
      };
      intl = intl2.intl;
      return obj;
    } else if ("unavailable" === kind) {
      return { status: "unavailable" };
    } else {
      return "hidden" === kind ? { status: "hidden" } : undefined;
    }
  }, items2);
};
