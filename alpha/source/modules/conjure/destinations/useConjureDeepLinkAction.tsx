// Module ID: 19147
// Function ID: 19148
// Name: useConjureDeepLinkAction
// Dependencies: [19, 5093, 5115, 5176, 5423, 7827, 1071, 10846, 504, 10873, 7851, 1113, 4381, 19148, 2]
// Exports: default

// Module 19147 (useConjureDeepLinkAction)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 5423 */;
import conjureAppInServer from "conjureAppInServer" /* 7851 */;
import useConjurePublishAction from "useConjurePublishAction" /* 10846 */;
import openConjureDestination from "openConjureDestination" /* 10873 */;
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
    let obj10;
    let obj13;
    let obj14;
    let obj17;
    let obj18;
    let obj20;
    let obj21;
    let obj25;
    let obj26;
    let obj27;
    let obj33;
    let obj34;
    let obj38;
    let obj39;
    let obj9;
    if ("overlay" === type.type) {
      let obj3;
      const obj36 = openConjureDestination;
      if (obj36.canOpenConjureOverlay()) {
        obj3 = { kind: "destination", destination: { type: "overlay" } };
        const obj2 = { kind: "destination", destination: { type: "overlay" } };
      } else {
        obj3 = { kind: "unavailable" };
      }
      return { value: obj3 };
    } else if (null == projectId) {
      return { value: "patch_notes" === type.type ? { kind: "hidden" } : { kind: "unavailable" } };
    } else {
      const project = ConjureProjectStore.getProject(tmp24);
      type = tmp.type;
      if ("app_channel" !== type) {
        if ("voice_channel" !== type) {
          if ("profile_widget" === type) {
            let obj8;
            if (null == project) {
              obj8 = { value: { kind: "unavailable" } };
              const obj7 = { value: { kind: "unavailable" } };
            } else {
              let tmp15;
              if ("guild" === project.install_scope) {
                const guild_id2 = project.guild_id;
                tmp15 = guild_id2;
              }
              obj8 = { value: obj9 };
              obj9 = { kind: "destination", destination: obj10 };
              obj10 = { type: "profile_widget", guildId: tmp15, applicationId: project.application_id };
            }
            return obj8;
          } else if ("bot_dm" === type) {
            let obj12;
            if (null == project) {
              obj12 = { value: { kind: "unavailable" } };
              const obj11 = { value: { kind: "unavailable" } };
            } else {
              obj12 = { value: obj13 };
              obj13 = { kind: "destination", destination: obj14 };
              obj14 = { type: "bot_dm", botUserId: obj25.conjureProductionBotUserId(project) };
              obj25 = conjureAppInServer;
            }
            return obj12;
          } else if ("activity" === type) {
            let obj16;
            if (null == project) {
              obj16 = { value: { kind: "unavailable" } };
              const obj15 = { value: { kind: "unavailable" } };
            } else {
              obj16 = { value: obj17 };
              obj17 = { kind: "destination", destination: obj18 };
              obj18 = { type: "activity", applicationId: project.application_id };
            }
            return obj16;
          } else if ("automod" === type) {
            if (null != project) {
              if ("guild" === project.install_scope) {
                if (null != project.guild_id) {
                  const guild = GuildStore.getGuild(project.guild_id);
                  if (null != guild) {
                    let obj22;
                    if (PermissionStore.can(Permissions.MANAGE_GUILD, guild)) {
                      const obj19 = { value: obj20 };
                      obj20 = { kind: "destination", destination: obj21 };
                      obj22 = obj19;
                      obj21 = { type: "automod", guildId: project.guild_id };
                    }
                    return obj22;
                  }
                  obj22 = { value: { kind: "unavailable" } };
                }
              }
            }
            return { value: { kind: "unavailable" } };
          } else if ("server" === type) {
            if (null != project) {
              if ("guild" === project.install_scope) {
                if (null != project.guild_id) {
                  let obj24;
                  if (null != GuildStore.getGuild(project.guild_id)) {
                    obj24 = { value: obj26 };
                    obj26 = { kind: "destination", destination: obj27 };
                    obj27 = { type: "server", guildId: project.guild_id };
                  }
                  return obj24;
                }
              }
            }
            obj24 = { value: { kind: "unavailable" } };
            const obj28 = { value: { kind: "unavailable" } };
          } else if ("patch_notes" === type) {
            const publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp24);
            let found;
            if (publishStatus != null) {
              const patchNotesSent = publishStatus.patchNotesSent;
              if (patchNotesSent != null) {
                found = patchNotesSent.find((publishedRevision) => publishedRevision.publishedRevision === revision.revision);
              }
            }
            if (found == null) {
              found = null;
            }
            if (null != found) {
              const obj29 = { value: obj30 };
              return obj29;
            } else {
              if (null != project) {
                if ("guild" === project.install_scope) {
                  if (canPublishProject(project)) {
                    let publishedRevision;
                    const revision = tmp.revision;
                    if (publishStatus != null) {
                      publishedRevision = publishStatus.publishedRevision;
                    }
                    if (revision === publishedRevision) {
                      let obj32;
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
                        obj32 = { value: { kind: "hidden" } };
                        const obj31 = { value: { kind: "hidden" } };
                      } else {
                        obj32 = { value: obj33 };
                        obj33 = { kind: "patch_notes_offer", editorProps: obj34 };
                        obj34 = { projectId, guildId: guild_id, applicationId: null, projectName: null, publishedRevision: type.revision };
                        ({ application_id: obj4.applicationId, name: obj4.projectName } = project);
                      }
                      return obj32;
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
          let obj75;
          if (PermissionStore.can(Permissions.VIEW_CHANNEL, channel)) {
            const obj37 = { value: obj38 };
            obj38 = { kind: "destination", destination: obj39 };
            obj75 = obj37;
            obj39 = { type: type.type, guildId: guild_id1, channelId: type.channelId };
          }
          return obj75;
        }
      }
      obj75 = { value: { kind: "unavailable" } };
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
            const obj = projectId(guildId[13]);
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
