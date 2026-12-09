// Module ID: 5715
// Function ID: 5716
// Name: useTrackImpression
// Dependencies: [19, 5035, 5089, 5219, 1259, 1266, 1258, 572, 5567, 1346, 5716, 5717, 2]
// Exports: default

// Module 5715 (useTrackImpression)
import DispatcherDefault from "Dispatcher" /* 572 */;
import AnalyticsUtils2 from "AnalyticsUtils" /* 1258 */;
import _modDef1346 from "module_1346" /* 1346 */;
import AppAnalyticsUtils from "AppAnalyticsUtils" /* 5567 */;
import uniqueIdDefault from "uniqueId" /* 5716 */;
import react_mod from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5035 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5089 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5219 */;
import ImpressionStore from "ImpressionStore" /* 1259 */;
import AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1266 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let c10;
let c9;
let metroImportAll;
let metroImportDefault;
let unpackModuleId;
function trackImpression(type, disableTrack, omitFromImpressionStack) {
  let name;
  let properties;
  let flag = disableTrack;
  if (disableTrack === undefined) {
    flag = false;
  }
  let flag2 = omitFromImpressionStack;
  if (omitFromImpressionStack === undefined) {
    flag2 = false;
  }
  ({ name, type, properties } = type);
  if (type.type === AnalyticsUtils.ImpressionTypes.MODAL) {
    if (null == type.name) {
      unpackModuleId();
    }
  }
  if (!flag2) {
    metroImportDefault(type);
  }
  let guild_id;
  if (properties != null) {
    guild_id = properties.guild_id;
  }
  if (guild_id == null) {
    guild_id = SelectedGuildStore.getGuildId();
  }
  let channel_id;
  if (properties != null) {
    channel_id = properties.channel_id;
  }
  if (channel_id == null) {
    channel_id = SelectedChannelStore.getChannelId(guild_id);
  }
  const expandEventProperties = AnalyticsUtils2.expandEventProperties;
  const tmpResult = AnalyticsUtils2;
  const obj2 = { impression_type: type, location: authStore() };
  const tmpResult4 = AppAnalyticsUtils;
  const merged = Object.assign(tmpResult4.collectGuildAnalyticsMetadata(guild_id));
  const tmpResult5 = AppAnalyticsUtils;
  const merged1 = Object.assign(tmpResult5.collectChannelAnalyticsMetadata(ChannelStore.getChannel(channel_id)));
  const merged2 = Object.assign(properties);
  const result = expandEventProperties(obj2);
  if (flag) {
    React4(null, null);
  } else {
    const tmp16 = null != name && null != type;
    if (tmp16) {
      const tmpResult6 = AnalyticsUtils2;
      tmpResult6.debugLogEvent(name, result);
      closure_12(name, result);
    }
    React4(name, result);
  }
}
let react = react_mod;
({ setCurrentImpression: metroImportDefault, cleanupImpression: metroImportAll, setDebugTrackedData: c9, getLocation: c10, getImpressionStack: unpackModuleId } = ImpressionStore);
let obj = { analyticEventConfigs: AnalyticsUtils2.AnalyticEventConfigs, dispatcher: DispatcherDefault, TRACK_ACTION_NAME: "TRACK" };
let closure_12 = AnalyticsUtils.trackMaker(obj);
let result = size.fileFinishedImporting("modules/app_analytics/useTrackImpression.tsx");

export default function useTrackImpression(current) {
  let closure_2;
  let ref;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = { disableTrack: false, trackOnInitialLoad: false };
  }
  dependencyMap = arg2;
  react = undefined;
  function cleanUpTrackedImpression() {
    current = ref3.current;
    const tmp = ref3;
    if (current != null) {
      current();
    }
    tmp.current = undefined;
  }
  function trackImpressionEffect() {
    const tmp5 = _modDef1346(ref.current, current);
    const tmp3 = ref;
    const tmp6 = !tmp5;
    if (tmp6) {
      tmp3.current = current;
    }
    const tmp10 = !_modDef1346(ref2.current, closure_2);
    const tmp7 = ref2;
    const tmp8 = closure_2;
    if (tmp10) {
      tmp7.current = tmp8;
    }
    if (!tmp5) {
      cleanUpTrackedImpression();
      obj = { sequenceId: uniqueIdDefault("impression_") };
      const merged = Object.assign(tmp4);
      try {
        trackImpression(obj, obj.disableTrack, obj.omitFromImpressionStack);
        const tmp17 = obj;
        if (!tmp17.omitFromImpressionStack) {
          ref3.current = () => closure_2_8(obj);
        }
      } catch (tmp20) {
        metroImportAll(obj);
        throw tmp20;
      }
    }
  }
  react = react.useRef(undefined);
  const ref2 = react.useRef(undefined);
  const ref3 = react.useRef(undefined);
  let tmp = obj(5717)(() => {
    if (obj.trackOnInitialLoad) {
      trackImpressionEffect();
    }
  });
  const effect = react.useEffect(() => {
    if (!obj.trackOnInitialLoad) {
      trackImpressionEffect();
    }
  });
  const effect1 = react.useEffect(() => () => {
    current = ref.current;
    const tmp = ref;
    if (current != null) {
      current();
    }
    tmp.current = undefined;
    closure_1_3.current = undefined;
    ref2.current = undefined;
  }, []);
};
export { trackImpression };
