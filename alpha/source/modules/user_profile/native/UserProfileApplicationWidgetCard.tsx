// Module ID: 15443
// Function ID: 15444
// Name: UserProfileApplicationWidgetCard
// Dependencies: [19, 17, 2199, 502, 21, 5398, 575, 11092, 15444, 15450, 15451, 15452, 15453, 15454, 15455, 5946, 504, 11086, 7840, 9572, 9597, 9606, 15456, 7837, 7834, 7861, 9093, 14037, 15460, 11085, 15464, 6042, 7888, 15400, 5925, 7885, 1114, 5939, 15465, 7031, 11441, 2]
// Exports: default

// Module 15443 (UserProfileApplicationWidgetCard)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod11086 from "module_11086" /* 11086 */;
import ApplicationWidgetLayoutName from "ApplicationWidgetLayoutName" /* 11092 */;
import UserProfileApplicationWidgetTopHeroLayoutDefault from "UserProfileApplicationWidgetTopHeroLayout" /* 15444 */;
import UserProfileApplicationWidgetTopContainedLayoutDefault from "UserProfileApplicationWidgetTopContainedLayout" /* 15450 */;
import UserProfileApplicationWidgetTopConjureHeroLayoutDefault from "UserProfileApplicationWidgetTopConjureHeroLayout" /* 15451 */;
import react from "react" /* 19 */;
import LocaleStore from "LocaleStore" /* 2199 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let c9;
let metroImportAll;
let metroImportDefault;
function renderTopLayout(arg0) {
  let compact;
  let disableInteraction;
  let header;
  let layoutName;
  let numberFormat;
  let resolveFieldValue;
  let showSkeletons;
  let topConfig;
  ({ layoutName, header, topConfig, resolveFieldValue, numberFormat, compact, disableInteraction, showSkeletons } = arg0);
  const tmp = undefined !== showSkeletons && showSkeletons;
  if (null == topConfig) {
    return null;
  } else if (ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_TOP_HERO === layoutName) {
    const obj2 = { header, topConfig, resolveFieldValue, numberFormat, compact, disableInteraction };
    return metroImportDefault(UserProfileApplicationWidgetTopHeroLayoutDefault, obj2);
  } else if (ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_TOP_CONTAINED === layoutName) {
    const obj3 = { header, topConfig, resolveFieldValue, numberFormat, compact, disableInteraction };
    return metroImportDefault(UserProfileApplicationWidgetTopContainedLayoutDefault, obj3);
  } else if (ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_TOP_CONJURE_HERO === layoutName) {
    let tmp3 = null;
    if (!compact) {
      const obj = { header, topConfig, resolveFieldValue, numberFormat, disableInteraction, showSkeletons: tmp, widgetName: tmp2 };
      tmp3 = metroImportDefault(UserProfileApplicationWidgetTopConjureHeroLayoutDefault, obj);
    }
    return tmp3;
  } else {
    return null;
  }
}
const View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll, Fragment: c9 } = Fragment);
let closure_10 = createStyles.createStyles((arg0) => {
  const obj = { editingHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, zIndex: 1 }, refresh: { flexDirection: "row", alignItems: "center", alignSelf: "flex-end", gap: nativeDefault.space.PX_4, marginTop: nativeDefault.space.PX_12 }, divider: { borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE, marginBottom: nativeDefault.space.PX_24 }, conjureHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, paddingBottom: nativeDefault.space.PX_12, marginBottom: nativeDefault.space.PX_16, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_MUTED }, conjureHeaderTitle: { flex: 1, minWidth: 0 }, conjureDivider: { borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_MUTED, marginVertical: nativeDefault.space.PX_16 }, previewCard: { borderWidth: 1, borderStyle: "dashed", borderColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED, overflow: "hidden" }, previewBody: { opacity: 0.6 }, ownerState: { gap: nativeDefault.space.PX_8, marginTop: nativeDefault.space.PX_16 }, authorization: { marginTop: nativeDefault.space.PX_16, padding: nativeDefault.space.PX_12, flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: nativeDefault.space.PX_12, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderColor: nativeDefault.colors.BORDER_MUTED, borderWidth: 1, borderRadius: nativeDefault.radii.md }, authorizationCopy: { flexBasis: 2 * nativeDefault.space.PX_160 * arg0, flexGrow: 100, flexShrink: 1, gap: nativeDefault.space.PX_4 }, authorizationButton: { flexBasis: nativeDefault.space.PX_96 * arg0, flexGrow: 1, flexShrink: 1 }, stillSyncing: { padding: nativeDefault.space.PX_8, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_4, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderRadius: nativeDefault.radii.md }, syncingCopy: { flexShrink: 1, textAlign: "center" } };
  ({ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, zIndex: 1 });
  ({ flexDirection: "row", alignItems: "center", alignSelf: "flex-end", gap: nativeDefault.space.PX_4, marginTop: nativeDefault.space.PX_12 });
  ({ borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE, marginBottom: nativeDefault.space.PX_24 });
  ({ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, paddingBottom: nativeDefault.space.PX_12, marginBottom: nativeDefault.space.PX_16, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_MUTED });
  ({ borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_MUTED, marginVertical: nativeDefault.space.PX_16 });
  ({ borderWidth: 1, borderStyle: "dashed", borderColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED, overflow: "hidden" });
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
  let cardStyle;
  let fetched;
  let hasAlreadyLinked;
  let hasIdentity;
  let intl5;
  let intl6;
  let isEditing;
  let isLoading;
  let items10;
  let items11;
  let items12;
  let items3;
  let items4;
  let items7;
  let items8;
  let items9;
  let layout;
  let obj25;
  let pending;
  let refresh;
  let rendererProps;
  let resolutionContext;
  let showPlaceholders;
  let string;
  let surfaceConfigs;
  let tmp38;
  let tmp43;
  let token;
  let z5K4Uv;
  userId = userId.userId;
  const widget = userId.widget;
  ({ cardStyle, rendererProps, isEditing } = userId);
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
  let obj = userId(stateFromStores[15]);
  const tmp3 = closure_10(obj.useFontScale());
  let obj2 = userId(stateFromStores[16]);
  const items = [token];
  stateFromStores = obj2.useStateFromStores(items, () => token.locale);
  const items1 = [stateFromStores];
  const memo = hasAlreadyLinked.useMemo(() => {
    const obj = _mod11086;
    return obj.createCompactNumberFormat(stateFromStores);
  }, items1);
  const items2 = [analyticsLocations];
  const obj3 = userId(stateFromStores[16]);
  const stateFromStores1 = obj3.useStateFromStores(items2, () => AuthenticationStore.getId() === userId);
  const obj4 = userId(stateFromStores[18]);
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
  const tmpResult = tmp(tmp2[19]);
  const data = tmpResult.useGame(canonicalGameId).data;
  let id;
  const tmp9 = widget(tmp2[20]);
  if (data != null) {
    id = data.id;
  }
  let tmp12 = rendererProps;
  const obj5 = { location: "UserProfileApplicationWidgetCard", applicationId: id, source: tmp(tmp2[21]).GameProfileSources.UserProfileApplicationWidget, sourceUserId: userId, trackEntryPointImpression: true, stackingBehavior: "stack" };
  const tmp9Result = tmp9(obj5);
  if (rendererProps == null) {
    tmp12 = tmp8(tmp2[22])(userId, widget.applicationId);
  }
  ({ surfaceConfigs, isLoading, hasIdentity, resolutionContext, showPlaceholders } = tmp12);
  const tmp13 = widget(tmp2[23])(getOrFetchApplication);
  ({ fetched, canStartAuthorization, hasAlreadyLinked } = tmp13);
  ({ startAuthorization: c4, token } = tmp13);
  const tmp8Result = widget(tmp2[24]);
  analyticsLocations = tmp8Result(tmp8(tmp2[25]).USER_PROFILE_APPLICATION_WIDGET).analyticsLocations;
  const tmpResult7 = tmp(tmp2[26]);
  trackUserProfileAction = tmpResult7.useUserProfileAnalyticsContext().trackUserProfileAction;
  const tmp15 = widget(tmp2[27])(widget.applicationId, stateFromStores1);
  ({ pending, refresh } = widget(tmp2[28])(widget.applicationId));
  widget(tmp2[28])(widget.applicationId);
  surfaceConfigs[tmp(undefined, tmp2[29]).ApplicationWidgetConfigSurface.WIDGET_TOP];
  surfaceConfigs[tmp(undefined, tmp2[29]).ApplicationWidgetConfigSurface.WIDGET_BOTTOM];
  let tmp21 = null != token;
  const tmp20 = trackUserProfileAction(widget(tmp2[30]), { application: getOrFetchApplication });
  if (tmp21) {
    const _Array = Array;
    const arr = Array.from(tmp(tmp2[31]).OAuth2ScopesSets.APPLICATION_IDENTITIES_SCOPES);
    let someResult = arr.some((item) => {
      const scopes = token.scopes;
      return scopes.includes(item);
    });
    if (!someResult) {
      let scopes = token.scopes;
      someResult = scopes.includes(tmp(tmp2[31]).OAuth2Scopes.SDK_SOCIAL_LAYER);
    }
    if (!someResult) {
      const scopes2 = token.scopes;
      someResult = scopes2.includes(tmp(tmp2[31]).OAuth2Scopes.SDK_SOCIAL_LAYER_PRESENCE);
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
  const tmpResult8 = tmp(tmp2[17]);
  const result = tmpResult8.bindResolveFieldValue(resolutionContext);
  const tmp19Result = trackUserProfileAction(widget(tmp2[32]), { title: str, leadingIcon: tmp20, onPress: tmp9Result });
  let tmp27 = tmp19Result;
  if (isEditing) {
    const obj6 = { style: tmp3.editingHeader, children: items3 };
    items3 = [tmp19Result, ];
    const obj7 = { widget };
    items3[1] = trackUserProfileAction(widget(tmp2[33]), obj7);
    tmp27 = closure_8(c4, obj6);
  }
  const tmpResult9 = tmp(tmp2[17]);
  const hasConjureLayoutResult = tmpResult9.hasConjureLayout(surfaceConfigs);
  let tmp32 = hasConjureLayoutResult;
  if (tmp32) {
    let result1 = true === showPlaceholders;
    if (!result1) {
      const tmpResult10 = tmp(tmp2[17]);
      result1 = tmpResult10.shouldShowConjureSkeletons(surfaceConfigs, result, hasIdentity);
    }
    tmp32 = result1;
  }
  if (hasConjureLayoutResult) {
    tmp(tmp2[17]);
  }
  if (hasConjureLayoutResult) {
    tmp(tmp2[17]);
  }
  let layout1;
  const tmp36 = renderTopLayout;
  if (tmp34 != null) {
    layout1 = tmp34.layout;
  }
  const obj8 = { layoutName: layout1, header: tmp38, topConfig: tmp34, resolveFieldValue: result, numberFormat: memo, disableInteraction: null != previewHeader, showSkeletons: tmp32, widgetName: str };
  tmp38 = null;
  if (!hasConjureLayoutResult) {
    tmp38 = tmp27;
  }
  const tmp36Result = tmp36(obj8);
  if (tmp35 != null) {
    layout = tmp35.layout;
  }
  let tmp19Result5 = null;
  const tmp40 = undefined !== tmp32 && tmp32;
  if (null != tmp35) {
    if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_STATS === layout) {
      const obj9 = { bottomConfig: tmp35, resolveFieldValue: result, numberFormat: memo };
      tmp19Result5 = tmp19(tmp8(tmp2[11]), obj9);
    } else if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_PROGRESS === layout) {
      const obj10 = { bottomConfig: tmp35, resolveFieldValue: result };
      tmp19Result5 = tmp19(tmp8(tmp2[12]), obj10);
    } else if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_COLLECTION === layout) {
      const obj11 = { bottomConfig: tmp35, resolveFieldValue: result };
      tmp19Result5 = tmp19(tmp8(tmp2[13]), obj11);
    } else {
      if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID !== layout) {
        if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST !== layout) {
          tmp19Result5 = null;
        }
      }
      const obj12 = { bottomConfig: tmp35, resolveFieldValue: result, numberFormat: memo, disableInteraction: null != previewHeader, showSkeletons: tmp40, widgetName: str };
      tmp19Result5 = tmp19(tmp8(tmp2[14]), obj12);
    }
  }
  let tmp42 = null == tmp36Result;
  if (hasConjureLayoutResult) {
    if (tmp42) {
      tmp42 = null == tmp19Result5;
    }
    tmp43 = tmp42;
  } else {
    tmp43 = tmp42 || null == tmp19Result5;
  }
  if (tmp43) {
    return null;
  } else {
    let tmp44Result = null;
    const tmp45 = closure_9;
    if (hasConjureLayoutResult) {
      tmp44Result = null;
      if ("" !== str) {
        const obj13 = { style: tmp3.conjureHeader, children: items4 };
        const obj14 = { variant: "body-sm/medium", color: "text-subtle", lineClamp: 1, style: tmp3.conjureHeaderTitle, children: str };
        items4 = [trackUserProfileAction(tmp(tmp2[34]).Text, obj14), ];
        let tmp19Result6 = null;
        const tmp60 = c4;
        if (null == previewHeader) {
          tmp19Result6 = null;
          if (isEditing) {
            const obj15 = { widget };
            tmp19Result6 = tmp19(tmp8(tmp2[33]), obj15);
          }
        }
        items4[1] = tmp19Result6;
        tmp44Result = tmp44(tmp60, obj13);
      }
    }
    const items5 = [tmp44Result, tmp36Result, , ];
    let tmp19Result7 = null;
    if (null != tmp36Result) {
      tmp19Result7 = null;
      if (null != tmp19Result5) {
        const obj16 = { style: hasConjureLayoutResult ? tmp3.conjureDivider : tmp3.divider };
        tmp19Result7 = tmp19(c4, obj16);
      }
    }
    const obj17 = { children: items5 };
    items5[2] = tmp19Result7;
    items5[3] = tmp19Result5;
    const tmp44Result4 = closure_8(tmp45, obj17);
    let tmp51 = cardStyle;
    const tmp8Result2 = widget(tmp2[35]);
    if (null != previewHeader) {
      const items6 = [cardStyle, tmp3.previewCard];
      tmp51 = items6;
    }
    const obj18 = { style: tmp51, children: items7 };
    items7 = [previewHeader, , , , ];
    let tmp19Result8 = tmp44Result4;
    if (null != previewHeader) {
      const obj19 = { style: tmp3.previewBody, pointerEvents: "none", children: tmp44Result4 };
      tmp19Result8 = tmp19(c4, obj19);
    }
    items7[1] = tmp19Result8;
    let tmp54 = null;
    if (stateFromStores1) {
      tmp54 = null;
      if (null == rendererProps) {
        let tmp44Result5;
        if (isEditing) {
          if (false === tmp15) {
            if (fetched) {
              const obj20 = { style: tmp3.authorization, children: items9 };
              const obj21 = { style: tmp3.authorizationCopy, children: items8 };
              const Text2 = tmp(tmp2[34]).Text;
              const intl2 = tmp(tmp2[36]).intl;
              const string2 = intl2.string;
              const t = tmp(tmp2[36]).t;
              const obj22 = { variant: "heading-xs/medium", color: "text-default", children: string2(fetched && canStartAuthorization && hasAlreadyLinked && !tmp21 ? t["9WarGY"] : t.UDPRLO) };
              items8 = [trackUserProfileAction(Text2, obj22), ];
              const Text3 = tmp(tmp2[34]).Text;
              const intl3 = tmp(tmp2[36]).intl;
              const string3 = intl3.string;
              const t2 = tmp(tmp2[36]).t;
              const obj23 = { variant: "body-xs/normal", color: "text-subtle", children: string3(fetched && canStartAuthorization && hasAlreadyLinked && !tmp21 ? t2.qgxnKe : t2["OW/2al"]) };
              items8[1] = trackUserProfileAction(Text3, obj23);
              items9 = [closure_8(c4, obj21), ];
              const obj24 = { style: tmp3.authorizationButton, children: trackUserProfileAction(Button, obj25) };
              Button = tmp(tmp2[37]).Button;
              const intl4 = tmp(tmp2[36]).intl;
              const string4 = intl4.string;
              const t3 = tmp(tmp2[36]).t;
              obj25 = {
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
              items9[1] = trackUserProfileAction(c4, obj24);
              tmp44Result5 = tmp44(tmp58, obj20);
              tmp54 = tmp44Result5;
            }
          }
        }
        tmp44Result5 = null;
        if (!isLoading) {
          tmp44Result5 = null;
          if (!hasIdentity) {
            const obj26 = { style: items10, children: items11 };
            items10 = [, ];
            ({ ownerState: arr8[0], stillSyncing: arr8[1] } = tmp3);
            const obj27 = { size: "xs", color: widget(tmp2[6]).colors.TEXT_MUTED };
            const HourglassIcon = tmp(tmp2[38]).HourglassIcon;
            items11 = [trackUserProfileAction(HourglassIcon, obj27), ];
            const obj28 = { variant: "body-sm/medium", color: "text-muted", style: tmp3.syncingCopy, children: string(z5K4Uv) };
            const Text = tmp(tmp2[34]).Text;
            const intl = tmp(tmp2[36]).intl;
            string = intl.string;
            const tmp56 = c4;
            if (null != canonicalGameId) {
              z5K4Uv = tmp(tmp2[36]).t.z5K4Uv;
            } else {
              z5K4Uv = tmp(tmp2[36]).t["dHt+Mt"];
            }
            items11[1] = trackUserProfileAction(Text, obj28);
            tmp44Result5 = tmp44(tmp56, obj26);
          }
        }
      }
    }
    items7[2] = tmp54;
    let tmp44Result6 = null;
    if (true === tmp15) {
      tmp44Result6 = null;
      if (null == rendererProps) {
        const obj29 = { accessibilityRole: "button", accessibilityLabel: intl5.string(tmp(tmp2[36]).t.wzzjk9), hitSlop: 8, disabled: pending, onPress: refresh, style: tmp3.refresh, children: items12 };
        const PressableOpacity = tmp(tmp2[39]).PressableOpacity;
        intl5 = tmp(tmp2[36]).intl;
        const obj30 = { size: "xs", color: widget(tmp2[6]).colors.TEXT_MUTED };
        const RetryIcon = tmp(tmp2[40]).RetryIcon;
        items12 = [trackUserProfileAction(RetryIcon, obj30), ];
        const obj31 = { variant: "body-xs/medium", color: "text-muted", children: intl6.string(tmp(tmp2[36]).t.wzzjk9) };
        const Text4 = tmp(tmp2[34]).Text;
        intl6 = tmp(tmp2[36]).intl;
        items12[1] = trackUserProfileAction(Text4, obj31);
        tmp44Result6 = tmp44(PressableOpacity, obj29);
      }
    }
    items7[3] = tmp44Result6;
    items7[4] = footer;
    return closure_8(tmp8Result2, obj18);
  }
};
export { renderTopLayout };
