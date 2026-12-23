// Module ID: 11175
// Function ID: 11176
// Name: useConjureDeepLinkAction
// Dependencies: [19, 5248, 5260, 5328, 5550, 7995, 1071, 11069, 504, 11024, 8022, 11176, 1114, 4497, 11177, 558, 2]
// Exports: default

// Module 11175 (useConjureDeepLinkAction)
import shallowEqualDefault from "shallowEqual" /* 558 */;
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 5550 */;
import conjureAppInServer from "conjureAppInServer" /* 8022 */;
import openConjureDestination from "openConjureDestination" /* 11024 */;
import useConjurePublishAction from "useConjurePublishAction" /* 11069 */;
import conjurePinnableProject from "conjurePinnableProject" /* 11176 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5248 */;
import GuildStore from "GuildStore" /* 5260 */;
import PermissionStore from "PermissionStore" /* 5328 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7995 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureProjectStore = ConjureProjectStore2;
let _require;

function areResolvedDeepLinksEqual(kind, kind2) {
  if (kind.kind !== kind2.kind) {
    return false;
  } else {
    kind = kind.kind;
    if ("destination" === kind) {
      const tmp8 = "destination" === kind2.kind && shallowEqualDefault(kind.destination, kind2.destination);
      return tmp8;
    } else if ("settings" === kind) {
      return "settings" === kind2.kind && kind.projectId === kind2.projectId && kind.guildId === kind2.guildId;
    } else if ("patch_notes_offer" === kind) {
      const tmp4 = "patch_notes_offer" === kind2.kind && shallowEqualDefault(kind.editorProps, kind2.editorProps);
      return tmp4;
    } else if ("patch_notes_sent" === kind) {
      const tmp = "patch_notes_sent" === kind2.kind && shallowEqualDefault(kind.sent, kind2.sent);
      return tmp;
    } else {
      return true;
    }
  }
}
const canPublishProject = ConjureProjectStore2.canPublishProject;
const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/conjure/destinations/useConjureDeepLinkAction.tsx");

export default function useConjureDeepLinkAction(projectId, arg1) {
  let guildId;
  let stateFromStores;
  _require = projectId;
  const type = arg1;
  let obj = stateFromStores;
  const tmp = _require;
  const context = stateFromStores.useContext(require("useConjurePublishAction").ConjurePublishActionContext);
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
  stateFromStores = tmpResult.useStateFromStores(items, () => {
    let obj12;
    let obj14;
    let obj16;
    let obj18;
    let obj20;
    let obj22;
    let obj24;
    let obj52;
    let obj8;
    if ("overlay" === type.type) {
      let obj4;
      const obj26 = openConjureDestination;
      if (obj26.canOpenConjureOverlay()) {
        obj4 = { kind: "destination", destination: { type: "overlay" } };
        const obj2 = { kind: "destination", destination: { type: "overlay" } };
      } else {
        obj4 = { kind: "unavailable" };
      }
      return obj4;
    } else if (null == projectId) {
      return "patch_notes" === type.type ? { kind: "hidden" } : { kind: "unavailable" };
    } else {
      let channel;
      let tmp28;
      let guild_id1;
      let tmp30;
      let guild_id4;
      let canResult;
      let obj5;
      let obj9;
      const project = ConjureProjectStore.getProject(tmp37);
      switch (type.type) {
        case "app_channel":
        {
          channel = ChannelStore.getChannel(tmp.channelId);
          tmp28 = channel == null;
          guild_id1 = undefined;
          if (!tmp28) {
            guild_id1 = channel.guild_id;
          }
          if (guild_id1 == null) {
            tmp30 = project == null;
            guild_id4 = undefined;
            if (!tmp30) {
              guild_id4 = project.guild_id;
            }
            guild_id1 = guild_id4;
          }
          if (guild_id1 == null) {
            guild_id1 = null;
          }
          if (null != channel) {
            if (null != guild_id1) {
              canResult = PermissionStore.can(Permissions.VIEW_CHANNEL, channel);
              if (canResult) {
                obj5 = { kind: "destination", destination: obj8 };
                obj8 = { type: type.type, guildId: guild_id1, channelId: type.channelId };
                obj9 = obj5;
              }
              return obj9;
            }
          }
          obj9 = { kind: "unavailable" };
          break;
        }
        case "voice_channel":
        {
          channel = ChannelStore.getChannel(tmp.channelId);
          tmp28 = channel == null;
          guild_id1 = undefined;
          if (!tmp28) {
            guild_id1 = channel.guild_id;
          }
          if (guild_id1 == null) {
            tmp30 = project == null;
            guild_id4 = undefined;
            if (!tmp30) {
              guild_id4 = project.guild_id;
            }
            guild_id1 = guild_id4;
          }
          if (guild_id1 == null) {
            guild_id1 = null;
          }
          if (null != channel) {
            if (null != guild_id1) {
              canResult = PermissionStore.can(Permissions.VIEW_CHANNEL, channel);
              if (canResult) {
                obj5 = { kind: "destination", destination: obj8 };
                obj8 = { type: type.type, guildId: guild_id1, channelId: type.channelId };
                obj9 = obj5;
              }
              return obj9;
            }
          }
          obj9 = { kind: "unavailable" };
          break;
        }
        case "profile_widget":
        {
          let obj11;
          if (null == project) {
            obj11 = { kind: "unavailable" };
          } else {
            let tmp25;
            if ("guild" === project.install_scope) {
              const guild_id3 = project.guild_id;
              tmp25 = guild_id3;
            }
            obj11 = { kind: "destination", destination: obj12 };
            obj12 = { type: "profile_widget", guildId: tmp25, applicationId: project.application_id };
          }
          return obj11;
        }
        case "bot_dm":
        {
          let obj13;
          if (null == project) {
            obj13 = { kind: "unavailable" };
          } else {
            obj13 = { kind: "destination", destination: obj14 };
            obj14 = { type: "bot_dm", botUserId: obj20.conjureProductionBotUserId(project) };
            obj20 = conjureAppInServer;
          }
          return obj13;
        }
        case "activity":
        {
          let obj15;
          if (null == project) {
            obj15 = { kind: "unavailable" };
          } else {
            obj15 = { kind: "destination", destination: obj16 };
            obj16 = { type: "activity", applicationId: project.application_id };
          }
          return obj15;
        }
        case "automod":
        {
          if (null != project) {
            if ("guild" === project.install_scope) {
              if (null != project.guild_id) {
                const guild = GuildStore.getGuild(project.guild_id);
                if (null != guild) {
                  let obj19;
                  if (PermissionStore.can(Permissions.MANAGE_GUILD, guild)) {
                    const obj17 = { kind: "destination", destination: obj18 };
                    obj19 = obj17;
                    obj18 = { type: "automod", guildId: project.guild_id };
                  }
                  return obj19;
                }
                obj19 = { kind: "unavailable" };
              }
            }
          }
          return { kind: "unavailable" };
        }
        case "server":
        {
          if (null != project) {
            if ("guild" === project.install_scope) {
              if (null != project.guild_id) {
                let obj21;
                if (null != GuildStore.getGuild(project.guild_id)) {
                  obj21 = { kind: "destination", destination: obj22 };
                  obj22 = { type: "server", guildId: project.guild_id };
                }
                return obj21;
              }
            }
          }
          obj21 = { kind: "unavailable" };
          break;
        }
        case "rail_pin":
        {
          const publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp37);
          let views;
          if (publishStatus != null) {
            views = publishStatus.views;
          }
          const tmp13 = null != views && publishStatus.views.views.length > 0;
          const obj6 = openConjureDestination;
          if (obj6.canPinConjureAppToRail()) {
            let obj25;
            const obj7 = conjurePinnableProject;
            if (obj7.canPinConjureProjectToRail(project, tmp13)) {
              let obj23;
              if (null == project) {
                obj23 = { kind: "unavailable" };
              } else {
                obj23 = { kind: "destination", destination: obj24 };
                obj24 = { type: "rail_pin", projectId: null, projectName: null };
                ({ id: obj10.projectId, name: obj10.projectName } = project);
              }
              obj25 = obj23;
            }
            return obj25;
          }
          obj25 = { kind: "unavailable" };
          break;
        }
        case "settings":
        {
          if (null == project) {
            return { kind: "unavailable" };
          } else {
            const guild_id2 = project.guild_id ?? guildId;
            return { kind: "settings", projectId: project.id, guildId: guild_id2 };
          }
          break;
        }
        case "patch_notes":
        {
          const publishStatus1 = ConjurePublishStatusStore.getPublishStatus(tmp37);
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
            return { kind: "patch_notes_sent", sent: found };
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
                    let obj51;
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
                      obj51 = { kind: "hidden" };
                    } else {
                      obj51 = { kind: "patch_notes_offer", editorProps: obj52 };
                      obj52 = { projectId, guildId: guild_id, applicationId: null, projectName: null, publishedRevision: type.revision };
                      ({ application_id: obj3.applicationId, name: obj3.projectName } = project);
                    }
                    return obj51;
                  }
                }
              }
            }
            return { kind: "hidden" };
          }
          break;
        }
        default:
        {
          break;
        }
      }
    }
  }, items1, areResolvedDeepLinksEqual);
  const items2 = [stateFromStores];
  return obj.useMemo(() => {
    let intl;
    const kind = stateFromStores.kind;
    if ("destination" === kind) {
      return {
        status: "ready",
        onPress() {
            const obj = projectId(guildId[9]);
            return obj.openConjureDestination(stateFromStores.destination);
          }
      };
    } else if ("settings" === kind) {
      return {
        status: "ready",
        onPress() {
            const obj = projectId(guildId[9]);
            return obj.openConjureAppSettings(stateFromStores.projectId, stateFromStores.guildId);
          }
      };
    } else if ("patch_notes_offer" === kind) {
      return {
        status: "ready",
        onPress() {
            const obj = projectId(guildId[9]);
            return obj.openConjurePatchNotesEditor(stateFromStores.editorProps);
          }
      };
    } else if ("patch_notes_sent" === kind) {
      let obj = {
        status: "ready",
        muted: true,
        labelOverride: intl.formatToPlainString(_modDef4497["35VEu5"], obj5),
        onPress() {
            const obj = projectId(guildId[14]);
            return obj.openConjureSentPatchNotes(stateFromStores.sent);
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
