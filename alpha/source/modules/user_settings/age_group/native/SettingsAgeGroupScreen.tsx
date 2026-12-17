// Module ID: 16918
// Function ID: 16919
// Name: SettingsAgeGroupScreen
// Dependencies: [19, 17, 8571, 1071, 21, 5315, 575, 8120, 2197, 5846, 1114, 3676, 16876, 11972, 16919, 16880, 2]
// Exports: default

// Module 16918 (SettingsAgeGroupScreen)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1114 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2197 */;
import _modDef3676 from "module_3676" /* 3676 */;
import Text_Text from "Text/Text" /* 5846 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8120 */;
import SettingsConstants from "SettingsConstants" /* 8571 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
import SettingLayoutDefault from "SettingLayout" /* 16880 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let obj2;
let tmp;
const AgeNoticeAgeGroupHeader2 = tmp(16919);
function SettingsAgeGroupHeader() {
  let constants;
  let intl;
  let intl2;
  let items;
  const tmp = closure_9();
  let obj = { style: tmp.headerContainer, children: items };
  const callback = react.useCallback(() => {
    const openUrl = AgeVerificationActionCreatorsDefault.openUrl;
    AgeVerificationActionCreatorsDefault;
    const obj = HelpdeskUtilsDefault;
    openUrl(obj.getArticleURL(constants.AGE_VERIFICATION_LEARN_MORE));
  }, []);
  const obj2 = { variant: "body-sm/semibold", color: "mobile-text-heading-primary", children: intl.string(_modDef3676.PY4MA0) };
  const Text = Text_Text.Text;
  intl = intl3.intl;
  items = [metroImportDefault(Text, obj2), ];
  const obj3 = { variant: "body-sm/normal", color: "text-default", children: intl2.format(_modDef3676["1DN29p"], { handleOnHelpUrlHook: callback }) };
  const Text2 = Text_Text.Text;
  intl2 = intl3.intl;
  items[1] = metroImportDefault(Text2, obj3);
  return metroImportAll(View, obj);
}
const View = react_native.View;
const MobileUserSettings = SettingsConstants.MobileUserSettings;
const HelpdeskArticles = Constants.HelpdeskArticles;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let obj = { headerContainer: obj2 };
obj2 = { gap: nativeDefault.space.PX_4, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16 };
let closure_9 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/user_settings/age_group/native/SettingsAgeGroupScreen.tsx");

export default function SettingsAgeGroupScreen() {
  let isAgeNoticeSettingsEnabled;
  let obj = isAgeNoticeSettingsEnabled(16876);
  isAgeNoticeSettingsEnabled = obj.useIsAgeNoticeSettingsEnabled();
  let items = [isAgeNoticeSettingsEnabled];
  const node = react.useMemo(() => {
    let AgeNoticeAgeGroupHeader;
    let intl;
    let items;
    let items1;
    const obj = { sections: items1, ListHeaderComponent: AgeNoticeAgeGroupHeader };
    const obj2 = { label: intl.string(_modDef3676["5Mi5TE"]), settings: items };
    const createList = SettingBuilders.createList;
    SettingBuilders;
    intl = intl3.intl;
    items = [, , ];
    ({ AGE_GROUP_CONFIRM: arr[0], AGE_GROUP_RESET: arr[1], AGE_GROUP_CONFIRM_ACCOUNT_STATUS: arr[2] } = MobileUserSettings);
    items1 = [obj2];
    const tmp4 = isAgeNoticeSettingsEnabled;
    if (tmp4) {
      AgeNoticeAgeGroupHeader = AgeNoticeAgeGroupHeader2.AgeNoticeAgeGroupHeader;
    } else {
      AgeNoticeAgeGroupHeader = SettingsAgeGroupHeader;
    }
    return createList(obj);
  }, items);
  return closure_7(SettingLayoutDefault, { node });
};
