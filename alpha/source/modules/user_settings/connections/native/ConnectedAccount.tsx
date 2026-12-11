// Module ID: 16990
// Function ID: 16991
// Name: ConnectedAccount
// Dependencies: [5, 32, 19, 17, 7475, 5113, 1071, 7691, 21, 5242, 1188, 575, 5846, 7689, 504, 5776, 1113, 5762, 6707, 7477, 6853, 5302, 16991, 11854, 5669, 5794, 7910, 8097, 16992, 16995, 7711, 7690, 11963, 5950, 2195, 8100, 8818, 13910, 3731, 1416, 5249, 9363, 6857, 6856, 2]

// Module 16990 (ConnectedAccount)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1113 */;
import AvatarUtils from "AvatarUtils" /* 1416 */;
import shared from "shared" /* 5249 */;
import native2 from "native" /* 5302 */;
import AlertActionCreatorsDefault from "AlertActionCreators" /* 5669 */;
import Text_Text from "Text/Text" /* 5762 */;
import AlertDefault from "Alert" /* 5794 */;
import GuildIconDefault from "GuildIcon" /* 6707 */;
import TableRowDivider from "TableRowDivider" /* 6853 */;
import PlatformsDefault from "Platforms" /* 7477 */;
import ConnectedAccountsActionCreatorsDefault from "ConnectedAccountsActionCreators" /* 7689 */;
import Constants2 from "Constants" /* 7691 */;
import TableSwitchRow2 from "TableSwitchRow" /* 7711 */;
import authorizeConnectionDefault from "authorizeConnection" /* 7910 */;
import InlineNotice2 from "InlineNotice" /* 8097 */;
import XLargeBoldIcon from "XLargeBoldIcon" /* 9363 */;
import InfoBoxDefault from "InfoBox" /* 11854 */;
import shouldWarnConnectedAccountTwoWayDefault from "shouldWarnConnectedAccountTwoWay" /* 16991 */;
import XboxTwoWayLinkUpsell from "XboxTwoWayLinkUpsell" /* 16992 */;
import PlayStationTwoWayLinkUpsell from "PlayStationTwoWayLinkUpsell" /* 16995 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConnectedAccountsStore from "ConnectedAccountsStore" /* 7475 */;
import GuildStore from "GuildStore" /* 5113 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import native_mod from "native" /* 1188 */;
import TextStyles from "TextStyles" /* 5846 */;
import size from "module_2" /* 2 */;

let importDefault, integrations;

let Fonts;
let c10;
let c9;
let closure_12;
let closure_15;
let closure_16;
let closure_17;
let map1;
let native;
let obj10;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let tmp2;
let unpackModuleId;
const _modDef3731 = tmp2(3731);
function Integration(integration) {
  let Button;
  let c1;
  let intl2;
  let items4;
  let items5;
  let items6;
  let obj5;
  let stringResult;
  let tmp5;
  integration = integration.integration;
  importDefault = undefined;
  let obj = integration(5242);
  legacyClassComponentStyles = obj.useLegacyClassComponentStyles(legacyClassComponentStyles);
  [tmp5, c1] = react.useState();
  _slicedToArray(react.useState(), 2);
  const items = [ConnectedAccountsStore];
  const items1 = [integration.id];
  const obj2 = integration(504);
  const stateFromStores = obj2.useStateFromStores(items, () => ConnectedAccountsStore.isJoining(integration.id), items1);
  const items2 = [GuildStore];
  const items3 = [integration.guild.id];
  const obj3 = integration(504);
  let tmp8Result = null == obj3.useStateFromStores(items2, () => GuildStore.getGuild(integration.guild.id), items3);
  if (tmp8Result) {
    const obj4 = { style: legacyClassComponentStyles.integrationJoinButton, children: closure_15(Button, obj5) };
    obj5 = {
      size: "sm",
      variant: "secondary",
      onPress() {
          const id = integration.id;
          const obj = ConnectedAccountsActionCreatorsDefault;
          obj.joinServer(id, () => {
            closure_1_1(id.id);
          });
        },
      disabled: stateFromStores,
      text: stringResult
    };
    Button = tmp(5776).Button;
    const intl = tmp(1113).intl;
    const string = intl.string;
    const t = tmp(1113).t;
    const tmp9 = View;
    if (stateFromStores) {
      stringResult = string(t.RXvQQu);
    } else {
      stringResult = string(t.XpeFYr);
    }
    tmp8Result = tmp8(tmp9, obj4);
  }
  let tmp11 = tmp5 === integration.id;
  if (tmp11) {
    const obj6 = { style: legacyClassComponentStyles.integrationErrorText, variant: "body-sm/medium", color: "text-feedback-critical", children: intl2.string(integration(1113).t.fEptJP) };
    const Text = tmp(5762).Text;
    intl2 = tmp(1113).intl;
    tmp11 = closure_15(Text, obj6);
  }
  const obj7 = { style: legacyClassComponentStyles.integrationContainer, children: items6 };
  const obj8 = { style: legacyClassComponentStyles.integrationContainerInternal, children: items4 };
  const obj9 = { guild: integration.guild, size: integration(6707).GuildIconSizes.SMALL, style: legacyClassComponentStyles.integrationGuildIcon };
  const tmp16 = GuildIconDefault;
  items4 = [closure_15(tmp16, obj9), , ];
  const obj10 = { style: legacyClassComponentStyles.integrationTextRowContainer, children: items5 };
  items5 = [, ];
  const obj11 = { lineClamp: 1, variant: "body-sm/medium", children: integration.guild.name };
  items5[0] = closure_15(integration(5762).Text, obj11);
  const Text2 = tmp(5762).Text;
  const obj12 = PlatformsDefault;
  const value = obj12.get(integration.type);
  let platformUserUrl;
  const tmp15 = closure_15;
  if (value != null) {
    const getPlatformUserUrl = value.getPlatformUserUrl;
    if (getPlatformUserUrl != null) {
      platformUserUrl = getPlatformUserUrl(integration.account);
    }
  }
  items5[1] = tmp15(Text2, { lineClamp: 1, variant: "body-xs/medium", color: "text-muted", children: platformUserUrl });
  items4[1] = closure_16(View, obj10);
  items4[2] = tmp8Result;
  items6 = [closure_16(View, obj8), tmp11];
  return closure_16(View, obj7);
}
function RowGroup(children) {
  let c0 = false;
  const Children = react.Children;
  return Children.map(children.children, (arg0) => {
    let items;
    let tmp = null;
    if (null != arg0) {
      let tmp3;
      const tmp2 = c0;
      if (tmp2) {
        const obj = { children: items };
        items = [closure_15(TableRowDivider.TableRowDivider, {}), arg0];
        tmp3 = authStore3(authStore4, obj);
      } else {
        c0 = true;
        tmp3 = arg0;
      }
      tmp = tmp3;
    }
    return tmp;
  });
}
const View = react_native.View;
({ AnalyticsLocations: c9, FRIEND_SYNC_PLATFORM_TYPES: c10, ACTIVITY_PLATFORM_TYPES: unpackModuleId, PlatformTypes: closure_12, HelpdeskArticles: map1, Fonts } = Constants);
const MetadataFields = Constants2.MetadataFields;
({ jsx: closure_15, jsxs: closure_16, Fragment: closure_17 } = Fragment);
let obj = { platformIcon: { width: 36, height: 36 }, connectedApplicationIdentityIcon: obj2, container: { marginHorizontal: 8, marginVertical: 4 }, connectedAccountItem: obj3, connectedAccountHeader: obj4, connectedAccountSection: obj5, integrationsSection: { paddingHorizontal: 12, paddingBottom: 12, gap: 0 }, integrationContainer: obj6, integrationContainerInternal: { alignItems: "center", flexDirection: "row" }, integrationTextRowContainer: { alignItems: "flex-start", flexDirection: "column", flex: 1 }, integrationErrorText: { alignItems: "center", marginTop: 4, marginBottom: 8 }, integrationCategoryLabel: { marginVertical: 0 }, integrationGuildIcon: { margin: 8 }, integrationJoinButton: { alignSelf: "center", marginEnd: 8, marginStart: 8 }, alertInfoBox: { marginTop: 8 }, alertBodyText: obj7, metadataContainer: obj8, metadataItemsContainer: { display: "flex", flexDirection: "row", flexWrap: "wrap", alignItems: "center", alignContent: "flex-start", padding: 8, flexShrink: 1 }, refreshButtonContainer: { marginRight: 4 }, metadataBannerContainer: { justifyContent: "center", flexWrap: "wrap", alignItems: "center", paddingHorizontal: 16, paddingVertical: 14 }, newBadge: { marginRight: 4 }, rowDivider: { flexBasis: "100%", height: 12 }, addDetailsButton: { paddingHorizontal: 16, flexGrow: 0, marginRight: 12 }, learnMoreButton: { paddingHorizontal: 16, flexGrow: 0 }, relinkButton: obj9, relinkText: { marginTop: 8 }, revokedNoticeContainer: obj10 };
obj2 = { borderRadius: native.getIconSize(native.Icon.Sizes.LARGE) };
const createLegacyClassComponentStyles = createStyles.createLegacyClassComponentStyles;
native = native_mod;
obj3 = { borderRadius: nativeDefault.modules.mobile.TABLE_ROW_BORDER_RADIUS, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, overflow: "hidden" };
obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST };
obj5 = { backgroundColor: nativeDefault.colors.TABLEROW_BACKGROUND_DEFAULT, paddingTop: 8, gap: 8 };
obj6 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL, marginTop: 12, paddingVertical: 4, borderRadius: nativeDefault.modules.mobile.TABLE_ROW_BORDER_RADIUS, flexDirection: "column", alignItems: "center" };
obj7 = { marginTop: 16 };
let merged = Object.assign(TextStyles(Fonts.PRIMARY_MEDIUM, nativeDefault.colors.TEXT_DEFAULT, 16));
obj8 = { display: "flex", flexDirection: "row", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderRadius: nativeDefault.radii.xs, marginHorizontal: 16, alignItems: "center", justifyContent: "space-between" };
obj9 = { paddingVertical: 8, paddingHorizontal: 12, borderRadius: nativeDefault.radii.round };
obj10 = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
let legacyClassComponentStyles = createLegacyClassComponentStyles(obj);
const PureComponent = react.PureComponent;
class ConnectedAccount extends PureComponent {
  constructor() {
    let applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    let obj = { isVisible: 1 === applyArgumentsResult.props.account.visibility, isMetadataVisible: 1 === applyArgumentsResult.props.account.metadataVisibility, inProgressVisibility: null, inProgressMetadataVisibility: null, showActivity: applyArgumentsResult.props.account.showActivity, friendSync: applyArgumentsResult.props.account.friendSync, metadataRefreshing: false, metadataAlreadyRefreshed: false };
    applyArgumentsResult.state = obj;
    applyArgumentsResult.handleDisconnect = function handleDisconnect() {
      let intl2;
      let intl3;
      let intl4;
      let intl5;
      let items;
      let obj6;
      let obj8;
      const tmp2 = legacyClassComponentStyles(require.context);
      const account = require.props.account;
      const obj = PlatformsDefault;
      const value = obj.get(account.type);
      const intl = intl7.intl;
      const obj2 = { provider: value.name };
      const formatResult = intl.format(intl7.t.VgqIPj, obj2);
      let tmp8;
      const tmp = require;
      if (shouldWarnConnectedAccountTwoWayDefault(account)) {
        const obj3 = { children: items };
        const obj4 = { style: tmp2.alertBodyText, variant: "body-md/medium", children: formatResult };
        items = [closure_15(Text_Text.Text, obj4), ];
        const obj5 = { style: tmp2.alertInfoBox, children: intl2.format(intl7.t.COW3Xn, obj6) };
        const tmp3Result = InfoBoxDefault;
        intl2 = tmp6(1113).intl;
        obj6 = { platformName: value.name };
        items[1] = closure_15(tmp3Result, obj5);
        tmp8 = authStore3(View, obj3);
      }
      const obj7 = { title: intl3.formatToPlainString(intl7.t.U5x12f, obj8), body: formatResult, cancelText: intl4.string(intl7.t["ETE/oC"]), children: tmp8, confirmText: intl5.string(intl7.t.ppppRJ), onConfirm: tmp.handleConfirmDisconnectAccount, confirmColor: AlertDefault.Colors.RED };
      const show = AlertActionCreatorsDefault.show;
      AlertActionCreatorsDefault;
      intl3 = tmp6(1113).intl;
      obj8 = { name: value.name };
      intl4 = tmp6(1113).intl;
      intl5 = tmp6(1113).intl;
      show(obj7);
    };
    applyArgumentsResult.handleConfirmDisconnectAccount = function handleConfirmDisconnectAccount() {
      const account = require.props.account;
      const obj = ConnectedAccountsActionCreatorsDefault;
      obj.disconnect(account.type, account.id);
    };
    _asyncToGenerator(async (arg0, value) => {
      let closure_0;
      let closure_1;
      let obj7;
      isVisible = arg0;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c3;
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let closure_2 = tmp;
              applyArgumentsResult = tmp4;
              const account = applyArgumentsResult.props.account;
              let num5 = 0;
              if (isVisible) {
                num5 = 1;
              }
              if (isVisible) {
                if (!account.verified) {
                  const obj4 = { inProgressVisibility: num5 };
                  applyArgumentsResult.setState(obj4);
                  const obj5 = { platformType: account.type };
                  applyArgumentsResult(closure_2[26])(obj5);
                  c5 = 3;
                  const obj6 = { value: undefined, done: true };
                  return obj6;
                }
              }
              const obj8 = { isVisible };
              applyArgumentsResult.setState(obj8);
              c3 = 1;
              c4 = 2;
              c5 = 1;
              const obj9 = { value: obj7.setVisibility(account.type, account.id, num5), done: false };
              obj7 = applyArgumentsResult(closure_2[13]);
              return obj9;
            }
          } else {
            if (1 === c4) {
              c3 = 0;
              const obj10 = { isVisible: !isVisible };
              closure_130_1.setState(obj10);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              c3 = 0;
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp19) {
          if (0 === c3) {
            c5 = 3;
            throw tmp19;
          } else {
            c4 = 1;
          }
        }
      }
    });
    applyArgumentsResult.handleVisibilityChange = function() {
      return isVisible(...arguments);
    };
    _asyncToGenerator(async (arg0, value) => {
      let closure_0;
      let closure_1;
      let obj7;
      isMetadataVisible = arg0;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c3;
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let closure_2 = tmp;
              applyArgumentsResult = tmp4;
              const account = applyArgumentsResult.props.account;
              let num5 = 0;
              if (isMetadataVisible) {
                num5 = 1;
              }
              if (isMetadataVisible) {
                if (!account.verified) {
                  const obj4 = { inProgressMetadataVisibility: num5 };
                  applyArgumentsResult.setState(obj4);
                  const obj5 = { platformType: account.type };
                  applyArgumentsResult(closure_2[26])(obj5);
                  c5 = 3;
                  const obj6 = { value: undefined, done: true };
                  return obj6;
                }
              }
              const obj8 = { isMetadataVisible };
              applyArgumentsResult.setState(obj8);
              c3 = 1;
              c4 = 2;
              c5 = 1;
              const obj9 = { value: obj7.setMetadataVisibility(account.type, account.id, num5), done: false };
              obj7 = applyArgumentsResult(closure_2[13]);
              return obj9;
            }
          } else {
            if (1 === c4) {
              c3 = 0;
              const obj10 = { isMetadataVisible: !isMetadataVisible };
              closure_130_1.setState(obj10);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              c3 = 0;
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp19) {
          if (0 === c3) {
            c5 = 3;
            throw tmp19;
          } else {
            c4 = 1;
          }
        }
      }
    });
    applyArgumentsResult.handleMetadataVisibilityChange = function() {
      return isMetadataVisible(...arguments);
    };
    _asyncToGenerator(async (friendSync) => {
      let c4 = 0;
      let c5 = 0;
      let c3 = 0;
      return (async (arg0, value) => {
        let obj7;
        if (c5 === 2) {
          c5 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            return { value, done: true };
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          try {
            c5 = 2;
            if (0 === c4) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 3;
                return { value, done: true };
              } else {
                closure_2 = tmp;
                closure_1 = tmp4;
                const account = applyArgumentsResult.props.account;
                const obj4 = { friendSync };
                applyArgumentsResult.setState(obj4);
                c3 = 1;
                c4 = 2;
                c5 = 1;
                const obj5 = { value: obj7.setFriendSync(account.type, account.id, friendSync), done: false };
                obj7 = closure_1(closure_2[13]);
                return obj5;
              }
            } else {
              if (1 === c4) {
                c3 = 0;
                const obj6 = { friendSync: !friendSync };
                closure_130_1.setState(obj6);
              } else if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                c5 = 3;
                return { value, done: true };
              } else {
                c3 = 0;
              }
              c5 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp10) {
            if (0 === c3) {
              c5 = 3;
              throw tmp10;
            } else {
              c4 = 1;
            }
          }
        }
      })();
    });
    applyArgumentsResult.handleFriendSyncChange = function() {
      return closure_0(...arguments);
    };
    let closure_0 = _asyncToGenerator(async (showActivity) => {
      let c4 = 0;
      let c5 = 0;
      let c3 = 0;
      return (async (arg0, value) => {
        let obj7;
        if (c5 === 2) {
          c5 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            return { value, done: true };
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          try {
            c5 = 2;
            if (0 === c4) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 3;
                return { value, done: true };
              } else {
                closure_2 = tmp;
                closure_1 = tmp4;
                const account = applyArgumentsResult.props.account;
                const obj4 = { showActivity };
                applyArgumentsResult.setState(obj4);
                c3 = 1;
                c4 = 2;
                c5 = 1;
                const obj5 = { value: obj7.setShowActivity(account.type, account.id, showActivity), done: false };
                obj7 = closure_1(closure_2[13]);
                return obj5;
              }
            } else {
              if (1 === c4) {
                c3 = 0;
                const obj6 = { showActivity: !showActivity };
                closure_130_1.setState(obj6);
              } else if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                c5 = 3;
                return { value, done: true };
              } else {
                c3 = 0;
              }
              c5 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp10) {
            if (0 === c3) {
              c5 = 3;
              throw tmp10;
            } else {
              c4 = 1;
            }
          }
        }
      })();
    });
    applyArgumentsResult.handleShowActivityChange = function() {
      return closure_0(...arguments);
    };
    applyArgumentsResult.handleReconnect = function handleReconnect() {
      const obj = { platformType: require.props.account.type, location: constants.REVOKED_CONNECTION_NOTICE };
      authorizeConnectionDefault(obj);
    };
    return applyArgumentsResult;
  }
  componentDidUpdate(account) {
    let inProgressMetadataVisibility;
    let inProgressVisibility;
    const self = this;
    account = this.props.account;
    if (account.account !== account) {
      const obj4 = { isVisible: 1 === account.visibility, isMetadataVisible: 1 === account.metadataVisibility };
      const merged = Object.assign(self.state);
      ({ showActivity: obj3.showActivity, friendSync: obj3.friendSync } = account);
      if (account.verified) {
        ({ inProgressVisibility, inProgressMetadataVisibility } = self.state);
        if (null != inProgressVisibility) {
          obj4.isVisible = 1 === inProgressVisibility;
          obj4.inProgressVisibility = null;
          const obj = ConnectedAccountsActionCreatorsDefault;
          obj.setVisibility(account.type, account.id, inProgressVisibility);
        }
        if (null != inProgressMetadataVisibility) {
          obj4.isMetadataVisible = 1 === inProgressMetadataVisibility;
          obj4.inProgressMetadataVisibility = null;
          const obj2 = ConnectedAccountsActionCreatorsDefault;
          const result = obj2.setMetadataVisibility(account.type, account.id, inProgressMetadataVisibility);
        }
      }
      self.setState(obj4);
    }
  }
  renderRevokedNotice() {
    let InlineNotice;
    let intl;
    let obj2;
    let obj3;
    let tmp2 = null;
    if (this.props.account.revoked) {
      const obj = { style: tmp.revokedNoticeContainer, children: closure_15(InlineNotice, obj2) };
      obj2 = { type: "info", message: intl.format(intl7.t["6C4lgA"], obj3), role: "none" };
      InlineNotice = InlineNotice2.InlineNotice;
      intl = intl7.intl;
      obj3 = { onReconnect: this.handleReconnect };
      tmp2 = closure_15(View, obj);
    }
    return tmp2;
  }
  renderUpsell() {
    const account = this.props.account;
    let tmp = null;
    if (!account.twoWayLink) {
      tmp = null;
      if (!account.revoked) {
        let tmp3;
        if (account.type === constants2.XBOX) {
          tmp3 = closure_15(XboxTwoWayLinkUpsell.XboxTwoWayLinkUpsell, {});
        } else {
          tmp3 = null;
          if (account.type === tmp2.PLAYSTATION) {
            tmp3 = closure_15(PlayStationTwoWayLinkUpsell.PlayStationTwoWayLinkUpsell, {});
          }
        }
        tmp = tmp3;
      }
    }
    return tmp;
  }
  renderVisibilityCheckRow() {
    let intl;
    const isVisible = this.state.isVisible;
    const obj = { label: intl.string(intl7.t.f7yOAX), value: isVisible, onValueChange: this.handleVisibilityChange };
    const TableSwitchRow = TableSwitchRow2.TableSwitchRow;
    intl = intl7.intl;
    return closure_15(TableSwitchRow, obj);
  }
  renderMetadataVisibilityCheckRow() {
    let intl;
    let isMetadataVisible;
    let isVisible;
    const self = this;
    const account = this.props.account;
    const obj = PlatformsDefault;
    const value = obj.get(account.type);
    let hasMetadata;
    if (value != null) {
      hasMetadata = value.hasMetadata;
    }
    if (true !== hasMetadata) {
      return null;
    } else {
      ({ isMetadataVisible, isVisible } = self.state);
      const obj2 = { label: intl.string(intl7.t.FYKGsL), value: isMetadataVisible, disabled: !isVisible, onValueChange: self.handleMetadataVisibilityChange };
      const TableSwitchRow = TableSwitchRow2.TableSwitchRow;
      intl = intl7.intl;
      return closure_15(TableSwitchRow, obj2);
    }
  }
  renderMetadata() {
    let Button;
    let Button2;
    let intl;
    let intl2;
    let intl3;
    let intl4;
    let intl5;
    let items;
    let items1;
    let items2;
    let obj11;
    let obj3;
    let obj9;
    const self = this;
    const tmp = legacyClassComponentStyles(this.context);
    const account = this.props.account;
    if (account.revoked) {
      return null;
    } else {
      let redditMetadataItems;
      let metadata = account.metadata;
      if (metadata == null) {
        metadata = {};
      }
      const obj2 = account(7690);
      const createdAtDate = obj2.getCreatedAtDate(metadata[MetadataFields.CREATED_AT], tmp2);
      const type = account.type;
      const tmp5 = MetadataFields;
      if (constants2.REDDIT === type) {
        const tmp3Result = account(11963);
        redditMetadataItems = tmp3Result.generateRedditMetadataItems(metadata);
      } else if (constants2.STEAM === type) {
        const tmp3Result7 = account(11963);
        redditMetadataItems = tmp3Result7.generateSteamMetadataItems(metadata);
      } else if (constants2.LETTERBOXD === type) {
        const tmp3Result8 = account(11963);
        redditMetadataItems = tmp3Result8.generateLetterboxdMetadataItems(metadata);
      } else {
        if (constants2.BLUESKY !== type) {
          if (constants2.TWITTER !== type) {
            if (constants2.MASTODON !== type) {
              if (constants2.EBAY === type) {
                const tmp3Result9 = account(11963);
                redditMetadataItems = tmp3Result9.generateEbayMetadataItems(metadata);
              } else if (constants2.PAYPAL === type) {
                const tmp3Result10 = account(11963);
                redditMetadataItems = tmp3Result10.generatePaypalMetadataItems(metadata);
              } else {
                redditMetadataItems = [];
                if (constants2.TIKTOK === type) {
                  const tmp3Result11 = account(11963);
                  redditMetadataItems = tmp3Result11.generateTikTokMetadataItems(metadata);
                }
              }
            }
          }
        }
        const tmp3Result12 = account(11963);
        redditMetadataItems = tmp3Result12.generateTwitterMetadataItems(metadata);
      }
      if (null !== createdAtDate) {
        const push = redditMetadataItems.push;
        let obj = { variant: "body-xs/normal", color: "interactive-text-default", children: intl.format(account(1113).t["9rfonh"], obj3) };
        const Text = tmp3(5762).Text;
        intl = tmp3(1113).intl;
        obj3 = { date: createdAtDate };
        push(closure_15(Text, obj, tmp5.CREATED_AT));
      }
      function handleRefresh() {
        self.setState({ metadataRefreshing: true });
        const obj = ConnectedAccountsActionCreatorsDefault;
        const refreshResult = obj.refresh(account.type, account.id);
        refreshResult.finally(() => {
          let state;
          const timerId = setTimeout(() => {
            state.setState({ metadataRefreshing: false, metadataAlreadyRefreshed: true });
          }, 2000);
        });
      }
      if (0 === redditMetadataItems.length) {
        const obj15 = self(7477);
        const value = obj15.get(account.type);
        let hasMetadata;
        if (value != null) {
          hasMetadata = value.hasMetadata;
        }
        let tmp21Result = null;
        if (true === hasMetadata) {
          let stringResult;
          const obj4 = { style: items, children: items1 };
          items = [, ];
          ({ metadataContainer: arr3[0], metadataBannerContainer: arr3[1] } = tmp);
          const obj5 = { text: intl4.string(account(1113).t.y2b7CA), style: tmp.newBadge };
          const TextBadge = tmp3(1188).TextBadge;
          intl4 = tmp3(1113).intl;
          items1 = [closure_15(TextBadge, obj5), , , , ];
          const obj6 = { variant: "body-xs/normal", children: intl5.string(account(1113).t.eH16Gn) };
          const Text2 = tmp3(5762).Text;
          intl5 = tmp3(1113).intl;
          items1[1] = closure_15(Text2, obj6);
          const obj7 = { style: tmp.rowDivider };
          items1[2] = closure_15(View, obj7);
          const obj8 = { style: tmp.addDetailsButton, children: closure_15(Button2, obj9) };
          Button2 = tmp3(5776).Button;
          const metadataAlreadyRefreshed = self.state.metadataAlreadyRefreshed;
          const intl6 = tmp3(1113).intl;
          const string = intl6.string;
          const t = tmp3(1113).t;
          const tmp21 = closure_16;
          if (metadataAlreadyRefreshed) {
            stringResult = string(t.i4jeWR);
          } else {
            stringResult = string(t["LVh3/5"]);
          }
          obj9 = { text: stringResult, size: "sm", onPress: handleRefresh, disabled: self.state.metadataRefreshing || self.state.metadataAlreadyRefreshed };
          items1[3] = closure_15(View, obj8);
          const obj10 = { style: tmp.learnMoreButton, children: closure_15(Button, obj11) };
          obj11 = {
            text: intl3.string(account(1113).t["8O0mlf"]),
            variant: "secondary",
            size: "sm",
            onPress() {
                    const openURL = self(dependencyMap[33]).openURL;
                    self(dependencyMap[33]);
                    const obj = self(dependencyMap[34]);
                    return openURL(obj.getArticleURL(constants.CONNECTION_DETAILS));
                  }
          };
          Button = tmp3(5776).Button;
          intl3 = tmp3(1113).intl;
          items1[4] = closure_15(View, obj10);
          tmp21Result = tmp21(tmp22, obj4);
        }
        return tmp21Result;
      } else {
        let tmp20Result;
        const IconButton = tmp3(8100).IconButton;
        if (self.state.metadataAlreadyRefreshed) {
          tmp20Result = tmp20(tmp3(8818).CheckmarkLargeBoldIcon, { size: "sm" });
        } else {
          tmp20Result = tmp20(tmp3(13910).RefreshIcon, { size: "sm" });
        }
        const obj12 = { size: "sm", variant: "icon-only", icon: tmp20Result, accessibilityLabel: intl2.string(account(1113).t.wzzjk9), onPress: handleRefresh, disabled: self.state.metadataRefreshing || self.state.metadataAlreadyRefreshed };
        intl2 = tmp3(1113).intl;
        const obj13 = { style: tmp.metadataContainer, children: items2 };
        items2 = [, ];
        const obj14 = { style: tmp.metadataItemsContainer, children: redditMetadataItems };
        const tmp20Result2 = closure_15(IconButton, obj12);
        items2[0] = closure_15(View, obj14);
        const obj16 = { style: tmp.refreshButtonContainer, children: tmp20Result2 };
        items2[1] = closure_15(View, obj16);
        return closure_16(View, obj13);
      }
    }
  }
  renderFriendSyncCheckRow() {
    let intl;
    const account = this.props.account;
    const friendSync = this.state.friendSync;
    let tmp2 = null;
    const obj = PlatformsDefault;
    if (set.has(obj.get(account.type).type)) {
      const obj2 = { label: intl.string(intl7.t["+KCMSi"]), value: friendSync, onValueChange: this.handleFriendSyncChange };
      const TableSwitchRow = TableSwitchRow2.TableSwitchRow;
      intl = intl7.intl;
      tmp2 = closure_15(TableSwitchRow, obj2);
    }
    return tmp2;
  }
  renderActivityCheckRow() {
    let intl;
    let obj3;
    const account = this.props.account;
    const showActivity = this.state.showActivity;
    const obj = PlatformsDefault;
    const value = obj.get(account.type);
    let tmp3 = null;
    if (unpackModuleId.has(value.type)) {
      const obj2 = { label: intl.formatToPlainString(intl7.t["6u6J0q"], obj3), value: showActivity, onValueChange: this.handleShowActivityChange };
      const TableSwitchRow = TableSwitchRow2.TableSwitchRow;
      intl = intl7.intl;
      obj3 = { platform: value.name };
      tmp3 = closure_15(TableSwitchRow, obj2);
    }
    return tmp3;
  }
  renderIntegrationsRow() {
    let intl;
    let items;
    let items1;
    const tmp = legacyClassComponentStyles(this.context);
    const account = this.props.account;
    let tmp2 = null;
    if (account.integrations.length > 0) {
      tmp2 = null;
      if (!account.revoked) {
        let obj = { style: items, children: items1 };
        items = [, ];
        ({ connectedAccountSection: arr[0], integrationsSection: arr[1] } = tmp);
        const obj2 = { style: tmp.integrationCategoryLabel, variant: "body-sm/medium", color: "mobile-text-heading-primary", children: intl.string(intl7.t.fOe3fZ) };
        const Text = Text_Text.Text;
        intl = intl7.intl;
        items1 = [closure_15(Text, obj2), ];
        integrations = account.integrations;
        items1[1] = integrations.map((integration) => {
          const obj = { integration };
          return closure_1_15(Integration, obj, integration.id);
        });
        tmp2 = authStore3(View, obj);
      }
    }
    return tmp2;
  }
  render() {
    let TableRow;
    let icon;
    let intl2;
    let items1;
    let items2;
    let makeSource;
    let name;
    let obj10;
    let obj4;
    let obj9;
    const self = this;
    const tmp = legacyClassComponentStyles(this.context);
    const props = this.props;
    const account = props.account;
    const theme = props.theme;
    const obj = PlatformsDefault;
    const value = obj.get(account.type);
    if (null != value.migrationData) {
      const intl = intl7.intl;
      const obj2 = { platformName: value.name };
      name = intl.format(_modDef3731.Glhokn, obj2);
    } else {
      name = value.name;
    }
    const obj3 = { accessible: true, accessibilityLabel: value.name, style: tmp.platformIcon, size: native.Icon.Sizes.LARGE, source: makeSource(obj4.isThemeDark(theme) ? icon.darkPNG : icon.lightPNG), disableColor: true };
    const Icon = native.Icon;
    makeSource = AvatarUtils.makeSource;
    AvatarUtils;
    icon = value.icon;
    obj4 = shared;
    const obj5 = { size: "sm", variant: "icon-only", icon: closure_15(XLargeBoldIcon.XLargeBoldIcon, { size: "sm" }), accessibilityLabel: intl2.string(intl7.t["DT39A+"]), onPress: self.handleDisconnect };
    const tmp6Result = closure_15(Icon, obj3);
    const IconButton = tmp7(8100).IconButton;
    intl2 = tmp7(1113).intl;
    const tmp6Result2 = closure_15(IconButton, obj5);
    const result = self.renderIntegrationsRow();
    const result1 = self.renderFriendSyncCheckRow();
    const result2 = self.renderActivityCheckRow();
    const result3 = self.renderMetadataVisibilityCheckRow();
    const result4 = self.renderVisibilityCheckRow();
    const renderRevokedNoticeResult = self.renderRevokedNotice();
    const renderUpsellResult = self.renderUpsell();
    const obj6 = { style: tmp.container, children: null };
    const obj7 = { style: tmp.connectedAccountItem, children: null };
    const renderMetadataResult = self.renderMetadata();
    const obj8 = { style: tmp.connectedAccountHeader, children: closure_15(TableRow, obj9) };
    const TableRowGroupContext = tmp7(6857).TableRowGroupContext;
    obj9 = { label: closure_15(Text_Text.Heading, { variant: "heading-sm/semibold", color: "text-strong", children: name }), subLabel: closure_15(Text_Text.Text, obj10), icon: tmp6Result, trailing: tmp6Result2 };
    TableRow = tmp7(6856).TableRow;
    obj10 = { variant: "body-sm/normal", color: "text-subtle", children: account.name };
    const items = [closure_15(View, obj8), , ];
    if (null == renderRevokedNoticeResult) {
      let tmp20Result;
      if (null == renderUpsellResult) {
        tmp20Result = null;
      }
      const obj11 = { value: true, children: items };
      items[1] = tmp20Result;
      const obj12 = { children: items1 };
      items1 = [result4, result3, result2, result1, result];
      items[2] = authStore3(RowGroup, obj12);
      obj7.children = authStore3(TableRowGroupContext, obj11);
      obj6.children = closure_15(View, obj7);
      return closure_15(View, obj6);
    }
    const obj13 = { style: tmp.connectedAccountSection, children: items2 };
    items2 = [renderRevokedNoticeResult, renderUpsellResult, renderMetadataResult];
    tmp20Result = tmp20(tmp19, obj13);
  }
}
const prototype = ConnectedAccount.prototype;
ConnectedAccount.contextType = native2.ThemeContext;
let result = size.fileFinishedImporting("modules/user_settings/connections/native/ConnectedAccount.tsx");

export default ConnectedAccount;
export const readStyles = legacyClassComponentStyles;
