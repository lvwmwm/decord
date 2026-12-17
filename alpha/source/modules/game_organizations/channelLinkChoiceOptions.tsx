// Module ID: 20994
// Function ID: 20995
// Name: channelLinkChoiceOptions
// Dependencies: [20978, 5971, 2]
// Exports: getChannelLinkChoiceForOption, getChannelLinkOptionValue, getNewChannelLinkChoice

// Module 20994 (channelLinkChoiceOptions)
import sanitizeGuildTextChannelNameDefault from "sanitizeGuildTextChannelName" /* 5971 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20978 */;
import size from "module_2" /* 2 */;

const constants = GameOrganizationsConstants.GameOrganizationChannelLinkType;
const _new = "new";
const result = size.fileFinishedImporting("modules/game_organizations/channelLinkChoiceOptions.tsx");

export const NEW_CHANNEL_OPTION_VALUE = "new";
export function getNewChannelLinkChoice(arg0) {
  const obj = { type: constants.NEW, new_channel_name: sanitizeGuildTextChannelNameDefault(arg0) };
  return obj;
}
export function getChannelLinkChoiceForOption(existing_channel_id, arg1) {
  let obj;
  if (existing_channel_id === _new) {
    obj = { type: constants.NEW, new_channel_name: sanitizeGuildTextChannelNameDefault(arg1) };
    const obj2 = { type: constants.NEW, new_channel_name: sanitizeGuildTextChannelNameDefault(arg1) };
  } else {
    obj = { type: constants.EXISTING, existing_channel_id };
  }
  return obj;
}
export function getChannelLinkOptionValue(choice) {
  let existing_channel_id;
  let type;
  if (choice != null) {
    type = choice.type;
  }
  if (type === constants.NEW) {
    existing_channel_id = _new;
  } else {
    let type1;
    if (choice != null) {
      type1 = choice.type;
    }
    if (type1 === tmp2.EXISTING) {
      existing_channel_id = choice.existing_channel_id;
    }
  }
  return existing_channel_id;
}
