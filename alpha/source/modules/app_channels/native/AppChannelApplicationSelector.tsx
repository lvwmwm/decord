// Module ID: 9409
// Function ID: 9410
// Name: AppChannelApplicationSelector
// Dependencies: [19, 21, 5581, 1114, 9410, 4597, 7113, 7022, 9412, 5834, 9413, 2128, 9413, 2]
// Exports: default

// Module 9409 (AppChannelApplicationSelector)
import Fragment from "Fragment" /* 21 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import AppChannelApplicationActionSheet from "AppChannelApplicationActionSheet" /* 9413 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/app_channels/native/AppChannelApplicationSelector.tsx");

export default function AppChannelApplicationSelector(surface) {
  let TableRow;
  let closure_5;
  let disabled;
  let guildId;
  let handlePress;
  let hasNoApplications;
  let name;
  let obj3;
  let onChange;
  let selectedApplication;
  let tmp12Result;
  let tmp13;
  let APP_CHANNEL = surface.surface;
  if (APP_CHANNEL === undefined) {
    let tmp2 = guildId;
    APP_CHANNEL = APP_CHANNEL(guildId[2]).EmbeddedSurfaceType.APP_CHANNEL;
  }
  let label = surface.label;
  if (label === undefined) {
    let tmp3 = APP_CHANNEL;
    const intl = APP_CHANNEL(guildId[3]).intl;
    label = intl.string(APP_CHANNEL(guildId[3]).t.oYTLIL);
  }
  guildId = surface.guildId;
  const channelId = surface.channelId;
  const selectedApplicationId = surface.selectedApplicationId;
  ({ onChange: closure_5, disabled } = surface);
  const description = surface.description;
  const tmp7 = APP_CHANNEL === APP_CHANNEL(guildId[2]).EmbeddedSurfaceType.VOICE_CHANNEL;
  let closure_6 = tmp7;
  let obj = APP_CHANNEL(guildId[4]);
  const appChannelApplicationOptions = obj.useAppChannelApplicationOptions(guildId, channelId, selectedApplicationId, APP_CHANNEL, disabled);
  ({ selectedApplication, hasNoApplications } = appChannelApplicationOptions);
  let tmp9 = true !== disabled;
  if (tmp9) {
    tmp9 = tmp7 || !hasNoApplications;
  }
  if (null != selectedApplication) {
    name = selectedApplication.name;
  } else {
    const intl2 = tmp5(tmp6[3]).intl;
    const string = intl2.string;
    if (tmp7) {
      name = string(label(tmp6[5]).KEB4Rm);
    } else {
      const t = tmp5(tmp6[3]).t;
      if (hasNoApplications) {
        name = string(t.MlQm3T);
      } else {
        name = string(t.F2FMFR);
      }
    }
  }
  const obj2 = { title: label, description, hasIcons: tmp13, children: channelId(TableRow, obj3) };
  tmp13 = !tmp7;
  const TableRowGroup = tmp5(tmp6[6]).TableRowGroup;
  if (tmp7) {
    tmp13 = null != selectedApplication;
  }
  obj3 = { label: name, accessibilityLabel: "" + label + " " + name, icon: tmp12Result, onPress: handlePress, arrow: tmp9, disabled: !tmp9 };
  TableRow = tmp5(tmp6[7]).TableRow;
  tmp12Result = null;
  if (null != selectedApplication) {
    const obj4 = { application: selectedApplication };
    tmp12Result = tmp12(label(tmp6[8]), obj4);
  }
  handlePress = undefined;
  if (tmp9) {
    handlePress = function handlePress() {
      let tmp3;
      const openLazy = ActionSheetActionCreatorsDefault.openLazy;
      ActionSheetActionCreatorsDefault;
      const obj = { surface: APP_CHANNEL, label: tmp3, guildId, channelId, selectedApplicationId, onChange };
      tmp3 = undefined;
      const tmp2 = asyncRequire(9413, dependencyMap.paths);
      const APP_CHANNEL_APPLICATION_ACTION_SHEET_KEY = AppChannelApplicationActionSheet.APP_CHANNEL_APPLICATION_ACTION_SHEET_KEY;
      if (closure_6) {
        tmp3 = label;
      }
      openLazy(tmp2, APP_CHANNEL_APPLICATION_ACTION_SHEET_KEY, obj);
    };
  }
  return channelId(TableRowGroup, obj2);
};
