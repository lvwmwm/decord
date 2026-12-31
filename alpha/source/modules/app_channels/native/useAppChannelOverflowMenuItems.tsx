// Module ID: 15285
// Function ID: 15286
// Name: useAppChannelOverflowMenuItems
// Dependencies: [19, 5580, 5581, 14454, 14453, 7907, 15286, 15287, 9308, 15288, 12304, 15289, 5978, 15292, 1114, 8140, 13055, 11492, 4499, 11383, 6139, 11811, 2]
// Exports: default

// Module 15285 (useAppChannelOverflowMenuItems)
import intl7 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import CircleInformationIcon from "CircleInformationIcon" /* 6139 */;
import PlayIcon from "PlayIcon" /* 8140 */;
import ShieldIcon from "ShieldIcon" /* 11383 */;
import StopIcon from "StopIcon" /* 11492 */;
import FlagIcon from "FlagIcon" /* 11811 */;
import closeFrameDefault from "closeFrame" /* 12304 */;
import RefreshIcon from "RefreshIcon" /* 13055 */;
import restartFrames from "restartFrames" /* 15288 */;
import react_mod from "react" /* 19 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

let closure_4;
let hasOwnProperty;
function useAppChannelAppActions(channel) {
  let bot;
  let closure_2;
  let closure_3;
  _require = channel;
  let application_id = channel.application_id;
  if (application_id == null) {
    application_id = null;
  }
  let obj = react;
  const items = [, ];
  ({ id: arr[0], guild_id: arr[1] } = channel);
  const memo = react.useMemo(() => {
    const obj = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, channelId: channel.id, guildId: channel.guild_id };
    return obj;
  }, items);
  let tmp4 = dependencyMap;
  const tmp5 = application_id(14454)(application_id, memo);
  dependencyMap = tmp5;
  let tmp6 = null;
  if (null != application_id) {
    tmp6 = bot(application_id, memo);
  }
  react = tmp6;
  let obj2 = require("useAppChannelClosed");
  const isAppChannelClosed = obj2.useIsAppChannelClosed(tmp6);
  const obj3 = require("useAppChannelApplication");
  const appChannelApplication = obj3.useAppChannelApplication(channel);
  bot = undefined;
  if (appChannelApplication != null) {
    bot = appChannelApplication.bot;
  }
  const tmp11 = application_id(15286)(application_id);
  let closure_6 = tmp11;
  const tmp12 = application_id(15287)(application_id).length > 0;
  let closure_7 = tmp12;
  const items1 = [application_id, bot, channel, tmp11, tmp5, tmp6, tmp12, isAppChannelClosed];
  return obj.useMemo(() => {
    let applicationId;
    let fn2;
    let fn3;
    let fn4;
    let fn5;
    let fn6;
    let localUser;
    let tmp2 = null;
    if (null != application_id) {
      tmp2 = null;
      const tmp4 = closure_2;
      if (isAppChannelClosed(closure_2)) {
        tmp2 = tmp4;
      }
    }
    const user = tmp2;
    let fn = null;
    if (isAppChannelClosed) {
      fn = null;
      if (null == closure_2) {
        fn = null;
        if (null != closure_3) {
          fn = () => {
            const obj = channel(closure_2[4]);
            const appChannelLaunch = obj.requestAppChannelLaunch(closure_1_3);
            const obj2 = channel(closure_2[8]);
            const result = obj2.dismissChannelSecondaryViewChat(channel.id);
          };
        }
      }
    }
    let obj = { launch: fn, reload: fn2, stop: fn3, devicePermissions: fn4, appInfo: fn5, report: fn6 };
    fn2 = null;
    if (null != tmp2) {
      fn2 = () => {
        const obj = restartFrames;
        return obj.restartFrame(user, { refresh: true });
      };
    }
    fn3 = null;
    if (null != tmp2) {
      fn3 = () => closeFrameDefault(user.id);
    }
    fn4 = null;
    if (null != application_id) {
      fn4 = null;
      if (null != appName) {
        fn4 = null;
        if (closure_7) {
          fn4 = () => {
            const obj = { applicationId, appName };
            return application_id(closure_2[11])(obj);
          };
        }
      }
    }
    fn5 = null;
    if (null != application_id) {
      fn5 = null;
      if (null != bot) {
        fn5 = () => {
          const obj = { userId: localUser.id, channelId: user.id, localUser };
          return application_id(closure_2[12])(obj);
        };
      }
    }
    fn6 = null;
    if (null != application_id) {
      fn6 = () => application_id(closure_2[13])(applicationId, user, "app_channel_header_mobile");
    }
    return obj;
  }, items1);
}
let react = react_mod;
({ isLaunched: closure_4, makeFrameId: hasOwnProperty } = FramesConstants);
let result = size.fileFinishedImporting("modules/app_channels/native/useAppChannelOverflowMenuItems.tsx");

export default function useAppChannelOverflowMenuItems(channel) {
  const tmp = useAppChannelAppActions(channel);
  const launch = tmp.launch;
  const reload = tmp.reload;
  const stop = tmp.stop;
  const devicePermissions = tmp.devicePermissions;
  const appInfo = tmp.appInfo;
  const report = tmp.report;
  let items = [launch, reload, stop, devicePermissions, appInfo, report];
  return devicePermissions.useMemo(() => {
    let intl;
    let intl2;
    let intl3;
    let intl4;
    let intl5;
    let intl6;
    if (null == report) {
      return [];
    } else {
      const items = [];
      if (null != launch) {
        const push = items.push;
        const obj = { label: intl.string(intl7.t.PPYvuv), IconComponent: PlayIcon.PlayIcon, action: tmp27 };
        intl = intl7.intl;
        push(obj);
      }
      if (null != reload) {
        const push4 = items.push;
        const obj2 = { label: intl4.string(intl7.t.kHie4V), IconComponent: RefreshIcon.RefreshIcon, action: tmp9 };
        intl4 = intl7.intl;
        push4(obj2);
      }
      if (null != stop) {
        const push5 = items.push;
        const obj3 = { label: intl5.string(intl7.t.wP5B4S), IconComponent: StopIcon.StopIcon, action: tmp10 };
        intl5 = intl7.intl;
        push5(obj3);
      }
      const items1 = [];
      if (null != devicePermissions) {
        const push2 = items1.push;
        const obj4 = { label: intl2.string(_modDef4499.wum6n2), IconComponent: ShieldIcon.ShieldIcon, action: tmp11 };
        intl2 = intl7.intl;
        push2(obj4);
      }
      if (null != appInfo) {
        const push6 = items1.push;
        const obj5 = { label: intl6.string(intl7.t.Sh2z9g), IconComponent: CircleInformationIcon.CircleInformationIcon, action: tmp19 };
        intl6 = intl7.intl;
        push6(obj5);
      }
      const push3 = items1.push;
      const obj6 = { label: intl3.string(intl7.t.NgA5vp), IconComponent: FlagIcon.FlagIcon, variant: "destructive", action: tmp };
      intl3 = intl7.intl;
      push3(obj6);
      const items2 = [items, items1];
      return items2.filter((item) => item.length > 0);
    }
  }, items);
};
export { useAppChannelAppActions };
