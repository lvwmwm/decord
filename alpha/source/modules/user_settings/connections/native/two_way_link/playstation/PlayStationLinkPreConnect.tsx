// Module ID: 8044
// Function ID: 8045
// Name: PlayStationLinkPreConnect
// Dependencies: [19, 8041, 21, 5315, 1508, 8045, 8020, 1114, 2]
// Exports: PlayStationLinkPreConnect

// Module 8044 (PlayStationLinkPreConnect)
import Fragment from "Fragment" /* 21 */;
import PlayStationLinkConstants from "PlayStationLinkConstants" /* 8041 */;
import _modDef8045 from "module_8045" /* 8045 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

let navigation;

let closure_4 = PlayStationLinkConstants.PlayStationLinkModalScenes;
const jsx = Fragment.jsx;
let closure_6 = createStyles.createStyles({ image: { width: 231, height: 160 } });
const result = size.fileFinishedImporting("modules/user_settings/connections/native/two_way_link/playstation/PlayStationLinkPreConnect.tsx");

export function PlayStationLinkPreConnect(arg0) {
  let autoStart;
  let constants;
  let platformType;
  navigation = undefined;
  ({ platformType, autoStart } = arg0);
  const tmp = closure_6();
  let obj = navigation(1508);
  navigation = obj.useNavigation();
  const items = [navigation];
  const items1 = [navigation];
  const callback = react.useCallback((arg0) => {
    navigation.push(constants.DISCORD_CONSENT, arg0);
  }, items);
  const callback1 = react.useCallback(() => {
    navigation.push(constants.ERROR, {});
  }, items1);
  const memo = react.useMemo(() => {
    const obj = { uri: _modDef8045 };
    return obj;
  }, []);
  const TwoWayLinkPreConnect = navigation(8020).TwoWayLinkPreConnect;
  const intl = navigation(1114).intl;
  const intl2 = navigation(1114).intl;
  return <TwoWayLinkPreConnect platformType={platformType} onError={callback1} onNext={callback} img={memo} imgStyle={tmp.image} title={intl.string(navigation(1114).t["6n+UPR"])} body={intl2.string(navigation(1114).t.JaaqIf)} autoStart={autoStart} />;
}
