// Module ID: 14566
// Function ID: 14567
// Name: UserSettingsSoundboardVolume
// Dependencies: [19, 17, 1071, 21, 5310, 14567, 7737, 14553, 1114, 6927, 14562, 11939, 5831, 2196, 2]
// Exports: default

// Module 14566 (UserSettingsSoundboardVolume)
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2196 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7737 */;
import SoundboardActionCreators from "SoundboardActionCreators" /* 11939 */;
import VolumeSliderDefault from "VolumeSlider" /* 14562 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
const View = react_native.View;
const HelpdeskArticles = Constants.HelpdeskArticles;
({ jsx: hasOwnProperty, Fragment: metroRequire, jsxs: metroImportDefault } = Fragment);
let closure_8 = createStyles.createStyles({ slider: { marginTop: 4 }, text: { marginTop: 4 } });
const result = size.fileFinishedImporting("modules/user_settings/voice/native/UserSettingsSoundboardVolume.tsx");

export default function SoundboardVolume() {
  let BPbGq7;
  let TableRow;
  let analyticsLocations;
  let format;
  let intl;
  let intl2;
  let intl3;
  let items;
  let obj3;
  let obj4;
  let obj6;
  let obj8;
  let obj9;
  let tmp3;
  const tmp = closure_8();
  let obj = analyticsLocations(14567);
  const amplitudinalSoundboardVolume = obj.getAmplitudinalSoundboardVolume();
  analyticsLocations = useAnalyticsLocationsDefault().analyticsLocations;
  const obj2 = { title: intl.string(analyticsLocations(1114).t.xbMc8r), hasIcons: false, children: closure_5(TableRow, obj3) };
  const UserSettingsTableRowGroup = analyticsLocations(14553).UserSettingsTableRowGroup;
  intl = analyticsLocations(1114).intl;
  obj3 = { label: intl2.string(analyticsLocations(1114).t.wQKOBb), subLabel: closure_7(closure_6, obj4) };
  TableRow = analyticsLocations(6927).TableRow;
  intl2 = analyticsLocations(1114).intl;
  obj4 = { children: items };
  const obj5 = { style: tmp.slider, children: closure_5(tmp3, obj6) };
  obj6 = {
    value: amplitudinalSoundboardVolume,
    maxVolume: 100,
    onValueChange(volume) {
      const obj = SoundboardActionCreators;
      return obj.updateUserSoundboardVolume(volume, analyticsLocations);
    },
    accessibilityLabel: intl3.string(analyticsLocations(1114).t.wQKOBb)
  };
  tmp3 = VolumeSliderDefault;
  intl3 = analyticsLocations(1114).intl;
  items = [closure_5(View, obj5), ];
  const obj7 = { style: tmp.text, variant: "body-sm/medium", children: format(BPbGq7, obj8) };
  const Text = analyticsLocations(5831).Text;
  const intl4 = analyticsLocations(1114).intl;
  format = intl4.format;
  obj8 = { helpCenterArticle: obj9.getArticleURL(HelpdeskArticles.SOUNDBOARD) };
  BPbGq7 = analyticsLocations(1114).t.BPbGq7;
  obj9 = HelpdeskUtilsDefault;
  items[1] = closure_5(Text, obj7);
  return closure_5(UserSettingsTableRowGroup, obj2);
};
