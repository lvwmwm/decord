// Module ID: 7907
// Function ID: 7908
// Name: useAppChannelApplication
// Dependencies: [1071, 7908, 7836, 2]
// Exports: useAppChannelApplication

// Module 7907 (useAppChannelApplication)
import Constants from "Constants" /* 1071 */;
import conjureDMAppChannel from "conjureDMAppChannel" /* 7908 */;
import size from "module_2" /* 2 */;

let tmp;
const ApplicationActionCreators = tmp(7836);
const ChannelTypes = Constants.ChannelTypes;
const result = size.fileFinishedImporting("modules/app_channels/useAppChannelApplication.tsx");

export function useAppChannelApplication(channel) {
  const obj = conjureDMAppChannel;
  let application_id = obj.useDMAppChannelApplicationId(channel);
  let type;
  if (channel != null) {
    type = channel.type;
  }
  if (type === ChannelTypes.GUILD_APP) {
    application_id = channel.application_id;
  }
  const tmpResult = ApplicationActionCreators;
  return tmpResult.useApplication(application_id).data;
}
