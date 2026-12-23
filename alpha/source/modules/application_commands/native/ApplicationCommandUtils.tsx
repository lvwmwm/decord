// Module ID: 13681
// Function ID: 13682
// Name: application_commands/ApplicationCommandUtils
// Dependencies: [8449, 8456, 6895, 1419, 13682, 13683, 8485, 2116, 11911, 11916, 10181, 2]
// Exports: getApplicationCommandsIconSource, openCommandAttachmentPreview

// Module 13681 (application_commands/ApplicationCommandUtils)
import AvatarUtilsDefault from "AvatarUtils" /* 1419 */;
import AssetRegistryDefault from "AssetRegistry" /* 2116 */;
import ApplicationCommandConstants from "ApplicationCommandConstants" /* 6895 */;
import DraftStore from "DraftStore" /* 8449 */;
import ApplicationCommandTypes from "ApplicationCommandTypes" /* 8485 */;
import UploadAttachmentActionCreatorsDefault from "UploadAttachmentActionCreators" /* 10181 */;
import showUploadPreviewActionSheetDefault from "showUploadPreviewActionSheet" /* 11911 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13682 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13683 */;
import UploadAttachmentStore from "UploadAttachmentStore" /* 8456 */;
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
