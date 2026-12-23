// Module ID: 9410
// Function ID: 9411
// Name: AppChannelApplicationActionSheet
// Dependencies: [19, 21, 5581, 1114, 9407, 5834, 7114, 9411, 9409, 4597, 7876, 7817, 7111, 2]
// Exports: default

// Module 9410 (AppChannelApplicationActionSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import TableRadioRow2 from "TableRadioRow" /* 7114 */;
import getAppChannelApplicationUnsupportedTextDefault from "getAppChannelApplicationUnsupportedText" /* 9411 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/app_channels/native/AppChannelApplicationActionSheet.tsx");

export default function AppChannelApplicationActionSheet(surface) {
  let guildId;
  let onChange;
  let selectedApplicationId;
  let APP_CHANNEL = surface.surface;
  if (APP_CHANNEL === undefined) {
    let tmp = APP_CHANNEL;
    let tmp2 = dependencyMap;
    APP_CHANNEL = APP_CHANNEL(5581).EmbeddedSurfaceType.APP_CHANNEL;
  }
  let label = surface.label;
  if (label === undefined) {
    const intl = APP_CHANNEL(1114).intl;
    label = intl.string(APP_CHANNEL(1114).t.F2FMFR);
  }
  ({ guildId, selectedApplicationId, onChange } = surface);
  const channelId = surface.channelId;
  const VOICE_CHANNEL = APP_CHANNEL(5581).EmbeddedSurfaceType.VOICE_CHANNEL;
  let obj = APP_CHANNEL(9407);
  const options = obj.useAppChannelApplicationOptions(guildId, channelId, selectedApplicationId, APP_CHANNEL).options;
  const items = [onChange];
  const callback = react.useCallback((arg0) => {
    let tmp2 = null;
    const tmp = onChange;
    if ("" !== arg0) {
      tmp2 = arg0;
    }
    tmp(tmp2);
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
  }, items);
  const mapped = options.map((item) => {
    let application;
    let status;
    ({ application, status } = item);
    const TableRadioRow = TableRadioRow2.TableRadioRow;
    return <TableRadioRow key={application.id} value={application.id} label={application.name} subLabel={getAppChannelApplicationUnsupportedTextDefault(status, APP_CHANNEL)} disabled={!status.supported} icon={null} />;
  });
  if (APP_CHANNEL === VOICE_CHANNEL) {
    const push = mapped.push;
    let TableRadioRow = tmp5(7114).TableRadioRow;
    const intl2 = tmp5(1114).intl;
    push(<TableRadioRow key="none" value="" label={intl2.string(onChange(4597).KEB4Rm)} />);
  }
  const ActionSheet = tmp5(7876).ActionSheet;
  const TableRadioGroup = tmp5(7111).TableRadioGroup;
  if (selectedApplicationId == null) {
    selectedApplicationId = "";
  }
  return <ActionSheet header={null}>{null}</ActionSheet>;
};
export const APP_CHANNEL_APPLICATION_ACTION_SHEET_KEY = "AppChannelApplicationActionSheet";
