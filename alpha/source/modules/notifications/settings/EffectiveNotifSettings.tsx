// Module ID: 15544
// Function ID: 15545
// Name: EffectiveNotifSettings
// Dependencies: [32, 15545, 1197, 2]
// Exports: legacySourceFingerprint, parseEffectiveNotifSettings

// Module 15544 (EffectiveNotifSettings)
import preloaded_user_settings from "preloaded_user_settings" /* 1197 */;
import _mod15545 from "module_15545" /* 15545 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let extendResult;
let intResult;
let intResult2;
let intResult3;
let minResult;
let object4Result;
let positiveResult;
let stringResult;
let z10;
let z11;
let z12;
let z2;
let z3;
let z4;
let z5;
const z = _mod15545.z;
let obj = { value: z2.boolean(), source: z3.enum(["legacy_proto", "legacy_default", "declarative", "declarative_sibling", "declarative_retired", "declarative_predecessor"]), explicit: z4.boolean(), inherited: z5.boolean(), setting_id: intResult.positive(), source_setting_id: positiveResult.nullable(), legacy_path: stringResult.regex(/^[a-z][a-z_]*\.[a-z][a-z_]*$/) };
const object = z.object;
z2 = _mod15545.z;
z3 = _mod15545.z;
z4 = _mod15545.z;
z5 = _mod15545.z;
const z6 = _mod15545.z;
const numberResult = z6.number();
intResult = numberResult.int();
const z7 = _mod15545.z;
const numberResult1 = z7.number();
const intResult1 = numberResult1.int();
positiveResult = intResult1.positive();
const z8 = _mod15545.z;
stringResult = z8.string();
const objectResult = object(obj);
const z9 = _mod15545.z;
const object2 = z9.object;
const obj2 = { contract_version: z10.literal(1), account_id: z11.string(), arm: z12.literal("treatment"), legacy_data_version: intResult2.nonnegative(), declarative_data_version: intResult3.nonnegative(), preferences: object4Result.strip() };
z10 = _mod15545.z;
z11 = _mod15545.z;
z12 = _mod15545.z;
const z13 = _mod15545.z;
const numberResult2 = z13.number();
intResult2 = numberResult2.int();
const z14 = _mod15545.z;
const numberResult3 = z14.number();
intResult3 = numberResult3.int();
const z15 = _mod15545.z;
const obj3 = { go_live: objectResult, voice_channel_activity: objectResult, friends_gaming: objectResult, custom_status_update: objectResult, friend_online: objectResult, profile_updates: objectResult, server_trending: objectResult, reactions: extendResult.optional(), summary_reminder: objectResult, upcoming_server_event: objectResult };
const object3 = z15.object;
const extend = objectResult.extend;
const obj4 = { value: minResult.max(2) };
const z16 = _mod15545.z;
const numberResult4 = z16.number();
const intResult4 = numberResult4.int();
minResult = intResult4.min(0);
extendResult = extend(obj4);
object4Result = object3(obj3);
let closure_3 = object2(obj2);
const result = size.fileFinishedImporting("modules/notifications/settings/EffectiveNotifSettings.tsx");

export function parseEffectiveNotifSettings(body) {
  const safeParseResult = closure_3.safeParse(body);
  let data;
  if (safeParseResult.success) {
    const _Object = Object;
    if (Object.keys(safeParseResult.data.preferences).length > 0) {
      data = safeParseResult.data;
    }
  }
  return data;
}
export function legacySourceFingerprint(c2, settings, values) {
  const entries = Object.entries(c2.preferences);
  return stringify(entries.map((item) => {
    let str4;
    let str5;
    let tmp;
    [tmp, ] = item;
    let tmp3;
    if (values != null) {
      tmp3 = values[tmp2];
    }
    if (null != tmp3) {
      let obj;
      if ("custom_status_update" === tmp) {
        const toggle = tmp3.toggle;
        const CustomStatusPushNotificationType = preloaded_user_settings.CustomStatusPushNotificationType;
        obj = toggle ? CustomStatusPushNotificationType.STATUS_PUSH_ENABLED : CustomStatusPushNotificationType.STATUS_PUSH_DISABLED;
      } else if ("reactions" === tmp) {
        const items = [preloaded_user_settings.ReactionNotificationType.NOTIFICATIONS_DISABLED, preloaded_user_settings.ReactionNotificationType.ONLY_DMS, preloaded_user_settings.ReactionNotificationType.NOTIFICATIONS_ENABLED];
        obj = items[tmp3.radio];
      } else {
        obj = { value: tmp3.toggle };
      }
      return obj;
    } else {
      [str4, str5] = str.split(".");
      _slicedToArray(str.split("."), 2);
      const replaced = str5.replace(/_([a-z])/g, (arg0, str) => str.toUpperCase());
      const tmp18 = settings[str4.replace(str4, /_([a-z])/g, (arg0, str) => str.toUpperCase())];
      let tmp4;
      if (tmp18 != null) {
        tmp4 = tmp18[replaced];
      }
      return tmp4;
    }
  }));
}
