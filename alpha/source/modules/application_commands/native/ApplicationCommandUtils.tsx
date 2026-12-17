// Module ID: 13422
// Function ID: 13423
// Name: application_commands/ApplicationCommandUtils
// Dependencies: [8362, 8369, 6815, 1418, 13423, 13424, 8398, 2115, 11577, 11582, 10077, 2]
// Exports: getApplicationCommandsIconSource, openCommandAttachmentPreview

// Module 13422 (application_commands/ApplicationCommandUtils)
import AvatarUtilsDefault from "AvatarUtils" /* 1418 */;
import AssetRegistryDefault from "AssetRegistry" /* 2115 */;
import ApplicationCommandConstants from "ApplicationCommandConstants" /* 6815 */;
import DraftStore from "DraftStore" /* 8362 */;
import ApplicationCommandTypes from "ApplicationCommandTypes" /* 8398 */;
import UploadAttachmentActionCreatorsDefault from "UploadAttachmentActionCreators" /* 10077 */;
import showUploadPreviewActionSheetDefault from "showUploadPreviewActionSheet" /* 11577 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13423 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13424 */;
import UploadAttachmentStore from "UploadAttachmentStore" /* 8369 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, importDefault;

const DraftType = DraftStore.DraftType;
const BuiltInSectionId = ApplicationCommandConstants.BuiltInSectionId;
let result = size.fileFinishedImporting("modules/application_commands/native/ApplicationCommandUtils.tsx");

export function getApplicationCommandsIconSource(section, stateFromStores) {
  let application;
  let bot;
  if (null == section) {
    return null;
  } else {
    const id = section.id;
    if (BuiltInSectionId.BUILT_IN === id) {
      const obj3 = AvatarUtilsDefault;
      return obj3.makeSource(AssetRegistryDefault2);
    } else if (tmp11.FRECENCY === id) {
      const obj2 = AvatarUtilsDefault;
      return obj2.makeSource(AssetRegistryDefault3);
    } else {
      let applicationIconSource;
      if (section.type === ApplicationCommandTypes.ApplicationCommandSectionType.APPLICATION) {
        const obj = { id: null, icon: null, bot, botIconFirst: true, guildMember: stateFromStores };
        ({ id: obj.id, icon: obj.icon, application } = section);
        bot = undefined;
        const getApplicationIconSource = AvatarUtilsDefault.getApplicationIconSource;
        AvatarUtilsDefault;
        if (application != null) {
          bot = application.bot;
        }
        applicationIconSource = getApplicationIconSource(obj);
      } else {
        applicationIconSource = AssetRegistryDefault;
      }
      return applicationIconSource;
    }
  }
}
export function openCommandAttachmentPreview(applicationCommandManager, channelId, name, fn) {
  let upload;
  _require = applicationCommandManager;
  importDefault = channelId;
  dependencyMap = name;
  upload = UploadAttachmentStore.getUpload(channelId, name, upload.SlashCommand);
  if (null != upload) {
    let obj = {
      type: "channel",
      source: require("trackMediaDraftActionsOpened").MediaDraftActionsSource.APPLICATION_COMMAND,
      channelId,
      disableSpoiler: true,
      onClose: fn,
      onRemove() {
          const obj = UploadAttachmentActionCreatorsDefault;
          obj.remove(channelId, upload.id, DraftType.SlashCommand);
          let found;
          if (applicationCommandManager != null) {
            const activeCommand = obj2.props.activeCommand;
            if (activeCommand != null) {
              const options = activeCommand.options;
              if (options != null) {
                found = options.find((name) => name.name === name);
              }
            }
          }
          if (null != found) {
            if (applicationCommandManager != null) {
              const result = obj2.insertOrJumpCommandOption(found, undefined, false, { displayText: "" });
            }
          }
        },
      upload
    };
    const tmp5 = showUploadPreviewActionSheetDefault;
    tmp5(obj);
  }
}
