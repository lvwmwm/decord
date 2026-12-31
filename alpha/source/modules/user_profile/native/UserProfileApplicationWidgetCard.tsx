// Module ID: 15617
// Function ID: 15618
// Name: UserProfileApplicationWidgetCard
// Dependencies: [19, 17, 2199, 502, 21, 5398, 575, 11108, 15618, 15624, 15625, 15626, 15627, 15628, 15629, 5947, 504, 11102, 7841, 9574, 9599, 9608, 15630, 7838, 7835, 7862, 9093, 14220, 15634, 15326, 11170, 1114, 11811, 15615, 10249, 8087, 11101, 15638, 6043, 7890, 15574, 5926, 7887, 5940, 15639, 7032, 11656, 15641, 2]
// Exports: default

// Module 15617 (UserProfileApplicationWidgetCard)
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1114 */;
import ContextMenu from "ContextMenu" /* 10249 */;
import _mod11102 from "module_11102" /* 11102 */;
import ApplicationWidgetLayoutName from "ApplicationWidgetLayoutName" /* 11108 */;
import MagicWandIcon from "MagicWandIcon" /* 11170 */;
import FlagIcon from "FlagIcon" /* 11811 */;
import UserProfileApplicationWidgetTopHeroLayoutDefault from "UserProfileApplicationWidgetTopHeroLayout" /* 15618 */;
import UserProfileApplicationWidgetTopContainedLayoutDefault from "UserProfileApplicationWidgetTopContainedLayout" /* 15624 */;
import UserProfileApplicationWidgetTopConjureHeroLayoutDefault from "UserProfileApplicationWidgetTopConjureHeroLayout" /* 15625 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import LocaleStore from "LocaleStore" /* 2199 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let c10;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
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
    return metroImportAll(UserProfileApplicationWidgetTopHeroLayoutDefault, obj2);
  } else if (ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_TOP_CONTAINED === layoutName) {
    const obj3 = { header, topConfig, resolveFieldValue, numberFormat, compact, disableInteraction };
    return metroImportAll(UserProfileApplicationWidgetTopContainedLayoutDefault, obj3);
  } else if (ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_TOP_CONJURE_HERO === layoutName) {
    let tmp3 = null;
    if (!compact) {
      const obj = { header, topConfig, resolveFieldValue, numberFormat, disableInteraction, showSkeletons: tmp, widgetName: tmp2 };
      tmp3 = metroImportAll(UserProfileApplicationWidgetTopConjureHeroLayoutDefault, obj);
    }
    return tmp3;
  } else {
    return null;
  }
}
({ Pressable: closure_4, View: hasOwnProperty } = react_native);
({ jsx: metroImportAll, jsxs: c9, Fragment: c10 } = Fragment);
let closure_11 = { top: 8, bottom: 8, left: 8, right: 8 };
let closure_12 = createStyles.createStyles((arg0) => {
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
  let c6;
  let canStartAuthorization;
  let cardStyle;
  let conjureProjectId;
  let fetched;
  let footer;
  let hasAlreadyLinked;
  let hasIdentity;
  let intl5;
  let intl6;
  let isEditing;
  let isLoading;
  let items10;
  let items11;
  let items12;
  let items13;
  let items4;
  let items5;
  let items8;
  let items9;
  let layout;
  let obj26;
  let pending;
  let previewHeader;
  let refresh;
  let rendererProps;
  let resolutionContext;
  let showPlaceholders;
  let string;
  let surfaceConfigs;
  let tmp20;
  let tmp45;
  let tmp50;
  let token;
  let z5K4Uv;
  userId = userId.userId;
  const widget = userId.widget;
  ({ cardStyle, rendererProps, isEditing } = userId);
  if (isEditing === undefined) {
    isEditing = false;
  }
  ({ previewHeader, footer } = userId);
  hasAlreadyLinked = undefined;
  c6 = undefined;
  token = undefined;
  let analyticsLocations;
  let trackUserProfileAction;
  let closure_10;
  closure_11 = undefined;
  let tmp = userId;
  let tmp2 = isEditing;
  let obj = userId(isEditing[15]);
  const tmp3 = closure_12(obj.useFontScale());
  let obj2 = userId(isEditing[16]);
  let items = [c6];
  const stateFromStores = obj2.useStateFromStores(items, () => _undefined.locale);
  let obj3 = stateFromStores;
  let items1 = [stateFromStores];
  const memo = stateFromStores.useMemo(() => {
    const obj = _mod11102;
    return obj.createCompactNumberFormat(stateFromStores);
  }, items1);
  let items2 = [token];
  const obj4 = userId(isEditing[16]);
  const stateFromStores1 = obj4.useStateFromStores(items2, () => AuthenticationStore.getId() === userId);
  const obj5 = userId(isEditing[18]);
  const getOrFetchApplication = obj5.useGetOrFetchApplication(widget.applicationId);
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
  let tmp9 = widget(tmp2[20]);
  if (data != null) {
    id = data.id;
  }
  let tmp12 = rendererProps;
  const obj6 = { location: "UserProfileApplicationWidgetCard", applicationId: id, source: tmp(tmp2[21]).GameProfileSources.UserProfileApplicationWidget, sourceUserId: userId, trackEntryPointImpression: true, stackingBehavior: "stack" };
  const tmp9Result = tmp9(obj6);
  if (rendererProps == null) {
    tmp12 = tmp8(tmp2[22])(userId, widget.applicationId);
  }
  ({ surfaceConfigs, isLoading, hasIdentity, resolutionContext, showPlaceholders } = tmp12);
  const tmp13 = widget(tmp2[23])(getOrFetchApplication);
  ({ fetched, canStartAuthorization, hasAlreadyLinked } = tmp13);
  ({ startAuthorization: c6, token } = tmp13);
  const tmp8Result = widget(tmp2[24]);
  analyticsLocations = tmp8Result(tmp8(tmp2[25]).USER_PROFILE_APPLICATION_WIDGET).analyticsLocations;
  const tmpResult7 = tmp(tmp2[26]);
  trackUserProfileAction = tmpResult7.useUserProfileAnalyticsContext().trackUserProfileAction;
  const tmp15 = widget(tmp2[27])(widget.applicationId, stateFromStores1);
  closure_10 = tmp17;
  ({ pending, refresh } = widget(tmp2[28])(widget.applicationId));
  const obj7 = { applicationId: widget.applicationId, projectId: conjureProjectId, shouldFetch: tmp20, entryPoint: "profile_widget", location: "UserProfileApplicationWidgetCard" };
  conjureProjectId = undefined;
  widget(tmp2[28])(widget.applicationId);
  const tmp8Result3 = widget(tmp2[29]);
  if (getOrFetchApplication != null) {
    conjureProjectId = getOrFetchApplication.conjureProjectId;
  }
  tmp20 = !tmp17 && !isEditing;
  if (tmp20) {
    let conjureProjectId1;
    if (getOrFetchApplication != null) {
      conjureProjectId1 = getOrFetchApplication.conjureProjectId;
    }
    tmp20 = null != conjureProjectId1;
  }
  const tmp8Result1Result = tmp8Result3(obj7);
  closure_11 = tmp8Result1Result;
  const items3 = [tmp8Result1Result, stateFromStores1, isEditing, null != previewHeader, userId, widget];
  const memo1 = obj3.useMemo(() => {
    let intl;
    const tmp = closure_10;
    if (!tmp) {
      const tmp2 = isEditing;
      if (!tmp2) {
        if (null != hitSlop) {
          let obj2 = { label: hitSlop.label, IconComponent: MagicWandIcon.MagicWandIcon, action: hitSlop.onEdit };
          const items = [obj2];
          const items1 = [items];
          const tmp9 = stateFromStores1;
          if (!tmp9) {
            let obj = {
              label: intl.string(intl7.t.D4GvHE),
              variant: "destructive",
              IconComponent: FlagIcon.FlagIcon,
              action() {
                        const obj = userId(isEditing[33]);
                        return obj.showReportModalForUserWidget(closure_1_0, widget);
                      }
            };
            const push = items1.push;
            intl = tmp7(1114).intl;
            const items2 = [obj];
            push(items2);
          }
          const obj3 = {
            items: items1,
            children(ref) {
                    let MoreHorizontalIcon;
                    let intl;
                    let obj2;
                    const obj = { ref: ref.ref, hitSlop, accessibilityRole: "button", accessibilityLabel: intl.string(userId(isEditing[31]).t.xpSHSk), children: analyticsLocations(MoreHorizontalIcon, obj2) };
                    const merged = Object.assign(Object.assign(ref, Object.assign({ ref: 0 })));
                    intl = userId(isEditing[31]).intl;
                    obj2 = { size: "sm", color: widget(isEditing[6]).colors.TEXT_MUTED };
                    MoreHorizontalIcon = userId(isEditing[35]).MoreHorizontalIcon;
                    return analyticsLocations(stateFromStores1, obj);
                  }
          };
          return metroImportAll(ContextMenu.ContextMenu, obj3);
        }
      }
    }
    return null;
  }, items3);
  surfaceConfigs[tmp(undefined, tmp2[36]).ApplicationWidgetConfigSurface.WIDGET_TOP];
  surfaceConfigs[tmp(undefined, tmp2[36]).ApplicationWidgetConfigSurface.WIDGET_BOTTOM];
  let tmp28 = null != token;
  const tmp27 = analyticsLocations(widget(tmp2[37]), { application: getOrFetchApplication });
  if (tmp28) {
    const _Array = Array;
    const arr = Array.from(tmp(tmp2[38]).OAuth2ScopesSets.APPLICATION_IDENTITIES_SCOPES);
    let someResult = arr.some((item) => {
      const scopes = token.scopes;
      return scopes.includes(item);
    });
    if (!someResult) {
      let scopes = token.scopes;
      someResult = scopes.includes(tmp(tmp2[38]).OAuth2Scopes.SDK_SOCIAL_LAYER);
    }
    if (!someResult) {
      const scopes2 = token.scopes;
      someResult = scopes2.includes(tmp(tmp2[38]).OAuth2Scopes.SDK_SOCIAL_LAYER_PRESENCE);
    }
    tmp28 = someResult;
  }
  if (null == rendererProps) {
    if (stateFromStores1) {
      if (!isEditing) {
        if (!isLoading) {
          if (!hasIdentity) {
            if (fetched) {
              if (canStartAuthorization) {
                if (!tmp28) {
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
  const tmp26Result = analyticsLocations(widget(tmp2[39]), { title: str, leadingIcon: tmp27, onPress: tmp9Result });
  let tmp26Result6 = memo1;
  if (isEditing) {
    const obj8 = { widget };
    tmp26Result6 = tmp26(tmp8(tmp2[40]), obj8);
  }
  let tmp35 = tmp26Result;
  if (null != tmp26Result6) {
    const obj9 = { style: tmp3.editingHeader, children: items4 };
    items4 = [tmp26Result, tmp26Result6];
    tmp35 = trackUserProfileAction(hasAlreadyLinked, obj9);
  }
  const tmpResult9 = tmp(tmp2[17]);
  const hasConjureLayoutResult = tmpResult9.hasConjureLayout(surfaceConfigs);
  let tmp39 = hasConjureLayoutResult;
  if (tmp39) {
    let result1 = true === showPlaceholders;
    if (!result1) {
      const tmpResult10 = tmp(tmp2[17]);
      result1 = tmpResult10.shouldShowConjureSkeletons(surfaceConfigs, result, hasIdentity);
    }
    tmp39 = result1;
  }
  if (hasConjureLayoutResult) {
    tmp(tmp2[17]);
  }
  if (hasConjureLayoutResult) {
    tmp(tmp2[17]);
  }
  let layout1;
  const tmp43 = renderTopLayout;
  if (tmp41 != null) {
    layout1 = tmp41.layout;
  }
  const obj10 = { layoutName: layout1, header: tmp45, topConfig: tmp41, resolveFieldValue: result, numberFormat: memo, disableInteraction: null != previewHeader, showSkeletons: tmp39, widgetName: str };
  tmp45 = null;
  if (!hasConjureLayoutResult) {
    tmp45 = tmp35;
  }
  const tmp43Result = tmp43(obj10);
  if (tmp42 != null) {
    layout = tmp42.layout;
  }
  let tmp26Result7 = null;
  const tmp47 = undefined !== tmp39 && tmp39;
  if (null != tmp42) {
    if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_STATS === layout) {
      const obj11 = { bottomConfig: tmp42, resolveFieldValue: result, numberFormat: memo };
      tmp26Result7 = tmp26(tmp8(tmp2[11]), obj11);
    } else if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_PROGRESS === layout) {
      const obj12 = { bottomConfig: tmp42, resolveFieldValue: result };
      tmp26Result7 = tmp26(tmp8(tmp2[12]), obj12);
    } else if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_COLLECTION === layout) {
      const obj13 = { bottomConfig: tmp42, resolveFieldValue: result };
      tmp26Result7 = tmp26(tmp8(tmp2[13]), obj13);
    } else {
      if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID !== layout) {
        if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST !== layout) {
          tmp26Result7 = null;
        }
      }
      const obj14 = { bottomConfig: tmp42, resolveFieldValue: result, numberFormat: memo, disableInteraction: null != previewHeader, showSkeletons: tmp47, widgetName: str };
      tmp26Result7 = tmp26(tmp8(tmp2[14]), obj14);
    }
  }
  let tmp49 = null == tmp43Result;
  if (hasConjureLayoutResult) {
    if (tmp49) {
      tmp49 = null == tmp26Result7;
    }
    tmp50 = tmp49;
  } else {
    tmp50 = tmp49 || null == tmp26Result7;
  }
  if (tmp50) {
    return null;
  } else {
    let tmp51Result = null;
    const tmp52 = closure_10;
    if (hasConjureLayoutResult) {
      tmp51Result = null;
      if ("" !== str) {
        const obj15 = { style: tmp3.conjureHeader, children: items5 };
        const obj16 = { variant: "body-sm/medium", color: "text-subtle", lineClamp: 1, style: tmp3.conjureHeaderTitle, children: str };
        items5 = [analyticsLocations(tmp(tmp2[41]).Text, obj16), ];
        let tmp55 = null;
        const tmp54 = hasAlreadyLinked;
        if (null == previewHeader) {
          tmp55 = tmp26Result6;
        }
        items5[1] = tmp55;
        tmp51Result = tmp51(tmp54, obj15);
      }
    }
    const items6 = [tmp51Result, tmp43Result, , ];
    let tmp26Result8 = null;
    if (null != tmp43Result) {
      tmp26Result8 = null;
      if (null != tmp26Result7) {
        const obj17 = { style: hasConjureLayoutResult ? tmp3.conjureDivider : tmp3.divider };
        tmp26Result8 = tmp26(hasAlreadyLinked, obj17);
      }
    }
    const obj18 = { children: items6 };
    items6[2] = tmp26Result8;
    items6[3] = tmp26Result7;
    const tmp51Result4 = trackUserProfileAction(tmp52, obj18);
    let tmp59 = cardStyle;
    const tmp8Result4 = widget(tmp2[42]);
    if (null != previewHeader) {
      const items7 = [cardStyle, tmp3.previewCard];
      tmp59 = items7;
    }
    const obj19 = { style: tmp59, children: items8 };
    items8 = [previewHeader, , , , ];
    let tmp26Result9 = tmp51Result4;
    if (null != previewHeader) {
      const obj20 = { style: tmp3.previewBody, pointerEvents: "none", children: tmp51Result4 };
      tmp26Result9 = tmp26(hasAlreadyLinked, obj20);
    }
    items8[1] = tmp26Result9;
    let tmp62 = null;
    if (stateFromStores1) {
      tmp62 = null;
      if (null == rendererProps) {
        let tmp51Result5;
        if (isEditing) {
          if (false === tmp15) {
            if (fetched) {
              const obj21 = { style: tmp3.authorization, children: items10 };
              const obj22 = { style: tmp3.authorizationCopy, children: items9 };
              const Text2 = tmp(tmp2[41]).Text;
              const intl2 = tmp(tmp2[31]).intl;
              const string2 = intl2.string;
              const t = tmp(tmp2[31]).t;
              const obj23 = { variant: "heading-xs/medium", color: "text-default", children: string2(fetched && canStartAuthorization && hasAlreadyLinked && !tmp28 ? t["9WarGY"] : t.UDPRLO) };
              items9 = [analyticsLocations(Text2, obj23), ];
              const Text3 = tmp(tmp2[41]).Text;
              const intl3 = tmp(tmp2[31]).intl;
              const string3 = intl3.string;
              const t2 = tmp(tmp2[31]).t;
              const obj24 = { variant: "body-xs/normal", color: "text-subtle", children: string3(fetched && canStartAuthorization && hasAlreadyLinked && !tmp28 ? t2.qgxnKe : t2["OW/2al"]) };
              items9[1] = analyticsLocations(Text3, obj24);
              items10 = [trackUserProfileAction(hasAlreadyLinked, obj22), ];
              const obj25 = { style: tmp3.authorizationButton, children: analyticsLocations(Button, obj26) };
              Button = tmp(tmp2[43]).Button;
              const intl4 = tmp(tmp2[31]).intl;
              const string4 = intl4.string;
              const t3 = tmp(tmp2[31]).t;
              obj26 = {
                size: "sm",
                text: string4(fetched && canStartAuthorization && hasAlreadyLinked && !tmp28 ? t3.vD60Pv : t3.S0W8Z5),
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
              items10[1] = analyticsLocations(hasAlreadyLinked, obj25);
              tmp51Result5 = tmp51(tmp66, obj21);
              tmp62 = tmp51Result5;
            }
          }
        }
        tmp51Result5 = null;
        if (!isLoading) {
          tmp51Result5 = null;
          if (!hasIdentity) {
            const obj27 = { style: items11, children: items12 };
            items11 = [, ];
            ({ ownerState: arr10[0], stillSyncing: arr10[1] } = tmp3);
            const obj28 = { size: "xs", color: widget(tmp2[6]).colors.TEXT_MUTED };
            const HourglassIcon = tmp(tmp2[44]).HourglassIcon;
            items12 = [analyticsLocations(HourglassIcon, obj28), ];
            const obj29 = { variant: "body-sm/medium", color: "text-muted", style: tmp3.syncingCopy, children: string(z5K4Uv) };
            const Text = tmp(tmp2[41]).Text;
            let intl = tmp(tmp2[31]).intl;
            string = intl.string;
            const tmp64 = hasAlreadyLinked;
            if (null != canonicalGameId) {
              z5K4Uv = tmp(tmp2[31]).t.z5K4Uv;
            } else {
              z5K4Uv = tmp(tmp2[31]).t["dHt+Mt"];
            }
            items12[1] = analyticsLocations(Text, obj29);
            tmp51Result5 = tmp51(tmp64, obj27);
          }
        }
      }
    }
    items8[2] = tmp62;
    let tmp51Result6 = null;
    if (true === tmp15) {
      tmp51Result6 = null;
      if (null == rendererProps) {
        const obj30 = { accessibilityRole: "button", accessibilityLabel: intl5.string(tmp(tmp2[31]).t.wzzjk9), hitSlop: 8, disabled: pending, onPress: refresh, style: tmp3.refresh, children: items13 };
        const PressableOpacity = tmp(tmp2[45]).PressableOpacity;
        intl5 = tmp(tmp2[31]).intl;
        const obj31 = { size: "xs", color: widget(tmp2[6]).colors.TEXT_MUTED };
        const RetryIcon = tmp(tmp2[46]).RetryIcon;
        items13 = [analyticsLocations(RetryIcon, obj31), ];
        const obj32 = { variant: "body-xs/medium", color: "text-muted", children: intl6.string(tmp(tmp2[31]).t.wzzjk9) };
        const Text4 = tmp(tmp2[41]).Text;
        intl6 = tmp(tmp2[31]).intl;
        items13[1] = analyticsLocations(Text4, obj32);
        tmp51Result6 = tmp51(PressableOpacity, obj30);
      }
    }
    items8[3] = tmp51Result6;
    if (footer == null) {
      let conjureProjectId2;
      if (getOrFetchApplication != null) {
        conjureProjectId2 = getOrFetchApplication.conjureProjectId;
      }
      let tmp26Result10 = null;
      if (null != conjureProjectId2) {
        tmp26Result10 = null;
        if (!stateFromStores1) {
          tmp26Result10 = null;
          if (!isEditing) {
            tmp26Result10 = null;
            if (null == previewHeader) {
              const obj33 = { userId, application: getOrFetchApplication };
              tmp26Result10 = tmp26(tmp8(tmp2[47]), obj33);
            }
          }
        }
      }
      footer = tmp26Result10;
    }
    items8[4] = footer;
    return trackUserProfileAction(tmp8Result4, obj19);
  }
};
export { renderTopLayout };
