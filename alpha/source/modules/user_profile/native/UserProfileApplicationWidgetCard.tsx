// Module ID: 15280
// Function ID: 15281
// Name: UserProfileApplicationWidgetCard
// Dependencies: [19, 17, 2198, 502, 21, 5299, 575, 10969, 15281, 15329, 15330, 15331, 15332, 5848, 504, 15282, 7740, 9456, 9481, 9490, 15333, 7737, 7734, 7761, 8977, 13873, 15337, 10970, 15341, 5944, 7788, 15237, 7785, 5827, 1114, 5841, 15342, 6933, 11282, 2]
// Exports: default, renderTopLayout

// Module 15280 (UserProfileApplicationWidgetCard)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ApplicationWidgetLayoutName from "ApplicationWidgetLayoutName" /* 10969 */;
import UserProfileApplicationWidgetTopHeroLayoutDefault from "UserProfileApplicationWidgetTopHeroLayout" /* 15281 */;
import _mod15282 from "module_15282" /* 15282 */;
import UserProfileApplicationWidgetTopContainedLayoutDefault from "UserProfileApplicationWidgetTopContainedLayout" /* 15329 */;
import react from "react" /* 19 */;
import LocaleStore from "LocaleStore" /* 2198 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
const View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let closure_9 = createStyles.createStyles((arg0) => {
  const obj = { editingHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, zIndex: 1 }, refresh: { flexDirection: "row", alignItems: "center", alignSelf: "flex-end", gap: nativeDefault.space.PX_4, marginTop: nativeDefault.space.PX_12 }, divider: { borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE, marginBottom: nativeDefault.space.PX_24 }, ownerState: { gap: nativeDefault.space.PX_8, marginTop: nativeDefault.space.PX_16 }, authorization: { marginTop: nativeDefault.space.PX_16, padding: nativeDefault.space.PX_12, flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: nativeDefault.space.PX_12, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderColor: nativeDefault.colors.BORDER_MUTED, borderWidth: 1, borderRadius: nativeDefault.radii.md }, authorizationCopy: { flexBasis: 2 * nativeDefault.space.PX_160 * arg0, flexGrow: 100, flexShrink: 1, gap: nativeDefault.space.PX_4 }, authorizationButton: { flexBasis: nativeDefault.space.PX_96 * arg0, flexGrow: 1, flexShrink: 1 }, stillSyncing: { padding: nativeDefault.space.PX_8, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_4, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderRadius: nativeDefault.radii.md }, syncingCopy: { flexShrink: 1, textAlign: "center" } };
  ({ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, zIndex: 1 });
  ({ flexDirection: "row", alignItems: "center", alignSelf: "flex-end", gap: nativeDefault.space.PX_4, marginTop: nativeDefault.space.PX_12 });
  ({ borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE, marginBottom: nativeDefault.space.PX_24 });
  ({ gap: nativeDefault.space.PX_8, marginTop: nativeDefault.space.PX_16 });
  ({ marginTop: nativeDefault.space.PX_16, padding: nativeDefault.space.PX_12, flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: nativeDefault.space.PX_12, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderColor: nativeDefault.colors.BORDER_MUTED, borderWidth: 1, borderRadius: nativeDefault.radii.md });
  ({ flexBasis: 2 * nativeDefault.space.PX_160 * arg0, flexGrow: 100, flexShrink: 1, gap: nativeDefault.space.PX_4 });
  ({ flexBasis: nativeDefault.space.PX_96 * arg0, flexGrow: 1, flexShrink: 1 });
  ({ padding: nativeDefault.space.PX_8, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_4, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderRadius: nativeDefault.radii.md });
  return obj;
});
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileApplicationWidgetCard.tsx");

export default function UserProfileApplicationWidgetCard(userId) {
  let Button;
  let _undefined;
  let c4;
  let canStartAuthorization;
  let compact;
  let disableInteraction;
  let fetched;
  let hasAlreadyLinked;
  let hasIdentity;
  let header;
  let intl5;
  let intl6;
  let isEditing;
  let isLoading;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let layout;
  let layoutName;
  let numberFormat;
  let obj21;
  let pending;
  let refresh;
  let rendererProps;
  let resolutionContext;
  let resolveFieldValue;
  let string;
  let surfaceConfigs;
  let tmp31;
  let token;
  let topConfig;
  let z5K4Uv;
  userId = userId.userId;
  const widget = userId.widget;
  ({ rendererProps, isEditing } = userId);
  const cardStyle = userId.cardStyle;
  if (isEditing === undefined) {
    isEditing = false;
  }
  const previewHeader = userId.previewHeader;
  let stateFromStores;
  hasAlreadyLinked = undefined;
  c4 = undefined;
  token = undefined;
  let analyticsLocations;
  let trackUserProfileAction;
  let tmp = userId;
  const tmp2 = stateFromStores;
  const footer = userId.footer;
  let obj = userId(stateFromStores[13]);
  const tmp3 = closure_9(obj.useFontScale());
  let obj2 = userId(stateFromStores[14]);
  const items = [token];
  stateFromStores = obj2.useStateFromStores(items, () => token.locale);
  const items1 = [stateFromStores];
  const memo = hasAlreadyLinked.useMemo(() => {
    const obj = _mod15282;
    return obj.createCompactNumberFormat(stateFromStores);
  }, items1);
  const items2 = [analyticsLocations];
  const obj3 = userId(stateFromStores[14]);
  const stateFromStores1 = obj3.useStateFromStores(items2, () => AuthenticationStore.getId() === userId);
  const obj4 = userId(stateFromStores[16]);
  const getOrFetchApplication = obj4.useGetOrFetchApplication(widget.applicationId);
  let str;
  if (getOrFetchApplication != null) {
    str = getOrFetchApplication.name;
  }
  if (str == null) {
    str = "";
  }
  let canonicalGameId;
  if (getOrFetchApplication != null) {
    canonicalGameId = getOrFetchApplication.getCanonicalGameId();
  }
  const tmpResult = tmp(tmp2[17]);
  const data = tmpResult.useGame(canonicalGameId).data;
  let id;
  const tmp9 = widget(tmp2[18]);
  if (data != null) {
    id = data.id;
  }
  let tmp12 = rendererProps;
  const obj5 = { location: "UserProfileApplicationWidgetCard", applicationId: id, source: tmp(tmp2[19]).GameProfileSources.UserProfileApplicationWidget, sourceUserId: userId, trackEntryPointImpression: true, stackingBehavior: "stack" };
  const tmp9Result = tmp9(obj5);
  if (rendererProps == null) {
    tmp12 = tmp8(tmp2[20])(userId, widget.applicationId);
  }
  ({ surfaceConfigs, isLoading, hasIdentity, resolutionContext } = tmp12);
  const tmp13 = widget(tmp2[21])(getOrFetchApplication);
  ({ fetched, canStartAuthorization, hasAlreadyLinked } = tmp13);
  ({ startAuthorization: c4, token } = tmp13);
  const tmp8Result = widget(tmp2[22]);
  analyticsLocations = tmp8Result(tmp8(tmp2[23]).USER_PROFILE_APPLICATION_WIDGET).analyticsLocations;
  const tmpResult3 = tmp(tmp2[24]);
  trackUserProfileAction = tmpResult3.useUserProfileAnalyticsContext().trackUserProfileAction;
  const tmp15 = widget(tmp2[25])(widget.applicationId, stateFromStores1);
  ({ pending, refresh } = widget(tmp2[26])(widget.applicationId));
  widget(tmp2[26])(widget.applicationId);
  const tmp17 = surfaceConfigs[tmp(undefined, tmp2[27]).ApplicationWidgetConfigSurface.WIDGET_TOP];
  const tmp18 = surfaceConfigs[tmp(undefined, tmp2[27]).ApplicationWidgetConfigSurface.WIDGET_BOTTOM];
  let tmp21 = null != token;
  const tmp20 = trackUserProfileAction(widget(tmp2[28]), { application: getOrFetchApplication });
  if (tmp21) {
    const _Array = Array;
    const arr = Array.from(tmp(tmp2[29]).OAuth2ScopesSets.APPLICATION_IDENTITIES_SCOPES);
    let someResult = arr.some((item) => {
      const scopes = token.scopes;
      return scopes.includes(item);
    });
    if (!someResult) {
      let scopes = token.scopes;
      someResult = scopes.includes(tmp(tmp2[29]).OAuth2Scopes.SDK_SOCIAL_LAYER);
    }
    if (!someResult) {
      const scopes2 = token.scopes;
      someResult = scopes2.includes(tmp(tmp2[29]).OAuth2Scopes.SDK_SOCIAL_LAYER_PRESENCE);
    }
    tmp21 = someResult;
  }
  if (null == rendererProps) {
    if (stateFromStores1) {
      if (!isEditing) {
        if (!isLoading) {
          if (!hasIdentity) {
            if (fetched) {
              if (canStartAuthorization) {
                if (!tmp21) {
                  return null;
                }
              }
            }
          }
        }
      }
    }
  }
  const tmpResult4 = tmp(tmp2[15]);
  const result = tmpResult4.bindResolveFieldValue(resolutionContext);
  const tmp19Result = trackUserProfileAction(widget(tmp2[30]), { title: str, leadingIcon: tmp20, onPress: tmp9Result });
  let tmp27 = tmp19Result;
  if (isEditing) {
    const obj6 = { style: tmp3.editingHeader, children: items3 };
    items3 = [tmp19Result, ];
    const obj7 = { widget };
    items3[1] = trackUserProfileAction(widget(tmp2[31]), obj7);
    tmp27 = closure_8(c4, obj6);
  }
  let layout1;
  if (tmp17 != null) {
    layout1 = tmp17.layout;
  }
  const obj8 = { layoutName: layout1, header: tmp31, topConfig: tmp17, resolveFieldValue: result, numberFormat: memo };
  tmp31 = null;
  if (null == previewHeader) {
    tmp31 = tmp27;
  }
  ({ layoutName, header, topConfig, resolveFieldValue, numberFormat, compact, disableInteraction } = obj8);
  let tmp19Result3 = null;
  if (null != topConfig) {
    if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_TOP_HERO === layoutName) {
      const obj9 = { header, topConfig, resolveFieldValue, numberFormat, compact, disableInteraction };
      tmp19Result3 = tmp19(tmp8(tmp2[8]), obj9);
    } else {
      tmp19Result3 = null;
      if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_TOP_CONTAINED === layoutName) {
        const obj10 = { header, topConfig, resolveFieldValue, numberFormat, compact, disableInteraction };
        tmp19Result3 = tmp19(tmp8(tmp2[9]), obj10);
      }
    }
  }
  if (tmp18 != null) {
    layout = tmp18.layout;
  }
  let tmp19Result4 = null;
  if (null != tmp18) {
    if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_STATS === layout) {
      const obj11 = { bottomConfig: tmp18, resolveFieldValue: result, numberFormat: memo };
      tmp19Result4 = tmp19(tmp8(tmp2[10]), obj11);
    } else if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_PROGRESS === layout) {
      const obj12 = { bottomConfig: tmp18, resolveFieldValue: result };
      tmp19Result4 = tmp19(tmp8(tmp2[11]), obj12);
    } else {
      tmp19Result4 = null;
      if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_COLLECTION === layout) {
        const obj13 = { bottomConfig: tmp18, resolveFieldValue: result };
        tmp19Result4 = tmp19(tmp8(tmp2[12]), obj13);
      }
    }
  }
  let tmp35Result4 = null;
  if (null != tmp19Result3) {
    tmp35Result4 = null;
    if (null != tmp19Result4) {
      const obj14 = { style: cardStyle, children: items4 };
      items4 = [previewHeader, tmp19Result3, , , , , ];
      const obj15 = { style: tmp3.divider };
      const tmp8Result2 = widget(tmp2[32]);
      items4[2] = trackUserProfileAction(c4, obj15);
      items4[3] = tmp19Result4;
      let tmp38 = null;
      if (stateFromStores1) {
        tmp38 = null;
        if (null == rendererProps) {
          let tmp35Result;
          if (isEditing) {
            if (false === tmp15) {
              if (fetched) {
                const obj16 = { style: tmp3.authorization, children: items6 };
                const obj17 = { style: tmp3.authorizationCopy, children: items5 };
                const Text2 = tmp(tmp2[33]).Text;
                const intl2 = tmp(tmp2[34]).intl;
                const string2 = intl2.string;
                const t = tmp(tmp2[34]).t;
                const obj18 = { variant: "heading-xs/medium", color: "text-default", children: string2(fetched && canStartAuthorization && hasAlreadyLinked && !tmp21 ? t["9WarGY"] : t.UDPRLO) };
                items5 = [trackUserProfileAction(Text2, obj18), ];
                const Text3 = tmp(tmp2[33]).Text;
                const intl3 = tmp(tmp2[34]).intl;
                const string3 = intl3.string;
                const t2 = tmp(tmp2[34]).t;
                const obj19 = { variant: "body-xs/normal", color: "text-subtle", children: string3(fetched && canStartAuthorization && hasAlreadyLinked && !tmp21 ? t2.qgxnKe : t2["OW/2al"]) };
                items5[1] = trackUserProfileAction(Text3, obj19);
                items6 = [closure_8(c4, obj17), ];
                const obj20 = { style: tmp3.authorizationButton, children: trackUserProfileAction(Button, obj21) };
                Button = tmp(tmp2[35]).Button;
                const intl4 = tmp(tmp2[34]).intl;
                const string4 = intl4.string;
                const t3 = tmp(tmp2[34]).t;
                obj21 = {
                  size: "sm",
                  text: string4(fetched && canStartAuthorization && hasAlreadyLinked && !tmp21 ? t3.vD60Pv : t3.S0W8Z5),
                  onPress: function handleConnect() {
                                  let str = "PRESS_APPLICATION_WIDGET_UNLINKED_CONNECT";
                                  const tmp = trackUserProfileAction;
                                  if (hasAlreadyLinked) {
                                    str = "PRESS_APPLICATION_WIDGET_LINKED_RECONNECT";
                                  }
                                  const obj = { action: str, applicationId: widget.applicationId };
                                  tmp(obj);
                                  const obj2 = { analyticsLocations };
                                  _undefined(obj2);
                                }
                };
                items6[1] = trackUserProfileAction(c4, obj20);
                tmp35Result = tmp35(tmp37, obj16);
                tmp38 = tmp35Result;
              }
            }
          }
          tmp35Result = null;
          if (!isLoading) {
            tmp35Result = null;
            if (!hasIdentity) {
              const obj22 = { style: items7, children: items8 };
              items7 = [, ];
              ({ ownerState: arr6[0], stillSyncing: arr6[1] } = tmp3);
              const obj23 = { size: "xs", color: widget(tmp2[6]).colors.TEXT_MUTED };
              const HourglassIcon = tmp(tmp2[36]).HourglassIcon;
              items8 = [trackUserProfileAction(HourglassIcon, obj23), ];
              const obj24 = { variant: "body-sm/medium", color: "text-muted", style: tmp3.syncingCopy, children: string(z5K4Uv) };
              const Text = tmp(tmp2[33]).Text;
              const intl = tmp(tmp2[34]).intl;
              string = intl.string;
              if (null != canonicalGameId) {
                z5K4Uv = tmp(tmp2[34]).t.z5K4Uv;
              } else {
                z5K4Uv = tmp(tmp2[34]).t["dHt+Mt"];
              }
              items8[1] = trackUserProfileAction(Text, obj24);
              tmp35Result = tmp35(tmp37, obj22);
            }
          }
        }
      }
      items4[4] = tmp38;
      let tmp35Result3 = null;
      if (true === tmp15) {
        tmp35Result3 = null;
        if (null == rendererProps) {
          const obj25 = { accessibilityRole: "button", accessibilityLabel: intl5.string(tmp(tmp2[34]).t.wzzjk9), hitSlop: 8, disabled: pending, onPress: refresh, style: tmp3.refresh, children: items9 };
          const PressableOpacity = tmp(tmp2[37]).PressableOpacity;
          intl5 = tmp(tmp2[34]).intl;
          const obj26 = { size: "xs", color: widget(tmp2[6]).colors.TEXT_MUTED };
          const RetryIcon = tmp(tmp2[38]).RetryIcon;
          items9 = [trackUserProfileAction(RetryIcon, obj26), ];
          const obj27 = { variant: "body-xs/medium", color: "text-muted", children: intl6.string(tmp(tmp2[34]).t.wzzjk9) };
          const Text4 = tmp(tmp2[33]).Text;
          intl6 = tmp(tmp2[34]).intl;
          items9[1] = trackUserProfileAction(Text4, obj27);
          tmp35Result3 = tmp35(PressableOpacity, obj25);
        }
      }
      items4[5] = tmp35Result3;
      items4[6] = footer;
      tmp35Result4 = tmp35(tmp8Result2, obj14);
    }
  }
  return tmp35Result4;
};
export function renderTopLayout(arg0) {
  let compact;
  let disableInteraction;
  let header;
  let layoutName;
  let numberFormat;
  let resolveFieldValue;
  let topConfig;
  ({ layoutName, header, topConfig, resolveFieldValue, numberFormat, compact, disableInteraction } = arg0);
  if (null == topConfig) {
    return null;
  } else {
    const tmp5 = require;
    if (ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_TOP_HERO === layoutName) {
      const obj2 = { header, topConfig, resolveFieldValue, numberFormat, compact, disableInteraction };
      return metroImportDefault(UserProfileApplicationWidgetTopHeroLayoutDefault, obj2);
    } else if (tmp5(10969).ApplicationWidgetLayoutName.WIDGET_TOP_CONTAINED === layoutName) {
      const obj = { header, topConfig, resolveFieldValue, numberFormat, compact, disableInteraction };
      return metroImportDefault(UserProfileApplicationWidgetTopContainedLayoutDefault, obj);
    } else {
      return null;
    }
  }
}
