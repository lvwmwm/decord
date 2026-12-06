// Module ID: 12357
// Function ID: 12358
// Name: GuildSettingsModalMemberEdit
// Dependencies: [19, 17, 5053, 5093, 5098, 5092, 5057, 5118, 1389, 12358, 1071, 21, 5186, 575, 5123, 12, 6798, 12359, 6799, 1113, 6890, 5247, 7854, 6827, 5242, 5707, 9224, 5105, 8182, 5706, 1188, 6912, 12360, 12361, 5897, 12366, 1505, 504, 38, 12356, 12332, 7352, 12371, 12378, 6661, 7311, 2]
// Exports: default

// Module 12357 (GuildSettingsModalMemberEdit)
import react_native from "react-native" /* 17 */;
import _modDef38 from "module_38" /* 38 */;
import nativeDefault from "native" /* 575 */;
import intl8 from "intl" /* 1113 */;
import native from "native" /* 1188 */;
import GuildRoleRecord from "GuildRoleRecord" /* 5093 */;
import CommunicationDisabledUtils from "CommunicationDisabledUtils" /* 5105 */;
import PermissionUtilsAll from "PermissionUtils" /* 5123 */;
import UserUtilsDefault from "UserUtils" /* 5242 */;
import native2 from "native" /* 5247 */;
import Text_Text from "Text/Text" /* 5707 */;
import ToastUtils from "ToastUtils" /* 5897 */;
import NavigatorHeader2 from "NavigatorHeader" /* 6827 */;
import HeaderActionButton2 from "HeaderActionButton" /* 7854 */;
import BotTagDefault from "BotTag" /* 9224 */;
import useCanToggleCommunicationDisableOnUser from "useCanToggleCommunicationDisableOnUser" /* 12356 */;
import GuildSettingsModalMembersActionCreatorsDefault from "GuildSettingsModalMembersActionCreators" /* 12360 */;
import GuildDisableCommunicationActionCreators from "GuildDisableCommunicationActionCreators" /* 12361 */;
import TransferOwnershipModalActionCreatorsDefault from "TransferOwnershipModalActionCreators" /* 12366 */;
import react from "react" /* 19 */;
import GuildRecord from "GuildRecord" /* 5053 */;
import GuildMemberStore from "GuildMemberStore" /* 5098 */;
import GuildRoleStore from "GuildRoleStore" /* 5092 */;
import GuildStore from "GuildStore" /* 5057 */;
import PermissionStore from "PermissionStore" /* 5118 */;
import UserStore from "UserStore" /* 1389 */;
import GuildSettingsModalMembersStore from "GuildSettingsModalMembersStore" /* 12358 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let importDefault, navigation;

let closure_15;
let closure_16;
let closure_17;
let closure_18;
let closure_19;
let closure_20;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
class GuildSettingsModalMemberEditScene {
  constructor(guildId) {
    let contentContainerStyle;
    let items5;
    let onClose;
    guildId = guildId.guildId;
    const userId = guildId.userId;
    let stateFromStores;
    ({ onClose, contentContainerStyle } = guildId);
    const tmp = guildId;
    let obj = guildId(stateFromStores[36]);
    navigation = obj.useNavigation();
    const obj2 = guildId(stateFromStores[37]);
    let items = [GuildStore];
    const tmp2 = stateFromStores;
    stateFromStores = obj2.useStateFromStores(items, () => GuildStore.getGuild(guildId));
    const items1 = [GuildRoleStore];
    const obj3 = guildId(stateFromStores[37]);
    const stateFromStores1 = obj3.useStateFromStores(items1, () => GuildRoleStore.getSortedRoles(guildId));
    const items2 = [UserStore];
    const obj4 = guildId(stateFromStores[37]);
    const stateFromStoresObject = obj4.useStateFromStoresObject(items2, () => {
      const currentUser = UserStore.getCurrentUser();
      _modDef38(null != currentUser, "GuildSettingsModalMemberEditScene: current user cannot be undefined");
      const obj = { user: UserStore.getUser(userId), currentUser };
      return obj;
    });
    const user = stateFromStoresObject.user;
    let currentUser = stateFromStoresObject.currentUser;
    const effect = user.useEffect(() => {
      let obj = userId(stateFromStores[32]);
      obj.startEditingNickname();
      return () => {
        const obj = userId(stateFromStores[32]);
        obj.stopEditingRoles();
      };
    }, []);
    const items3 = [GuildSettingsModalMembersStore, GuildMemberStore, PermissionStore, UserStore, GuildStore];
    const obj5 = guildId(stateFromStores[37]);
    const stateFromStoresObject1 = obj5.useStateFromStoresObject(items3, () => {
      let canManageUserResult;
      let canManageUserResult1;
      let canManageUserResult2;
      let canToggleCommunicationDisableOnUser;
      let id;
      let id1;
      let items;
      const obj = { member: GuildMemberStore.getMember(guildId, userId), nicknameError: GuildSettingsModalMembersStore.nicknameError, editRoles: GuildSettingsModalMembersStore.roles, isEditing: GuildSettingsModalMembersStore.isEditing, submitting: GuildSettingsModalMembersStore.isSubmitting, canChangeNick: canManageUserResult, canManageRoles: PermissionStore.can(constants.MANAGE_ROLES, stateFromStores), canKick: canManageUserResult1, canBan: canManageUserResult2, canDisableCommunication: canToggleCommunicationDisableOnUser(id, id1, items) };
      canManageUserResult = null != stateFromStores && null != user && PermissionStore.canManageUser(constants.MANAGE_NICKNAMES, user, tmp);
      canManageUserResult1 = null != tmp && null != user && obj2.canManageUser(tmp7.KICK_MEMBERS, user, tmp);
      id = undefined;
      canManageUserResult2 = null != tmp && null != user && obj2.canManageUser(tmp7.BAN_MEMBERS, user, tmp);
      canToggleCommunicationDisableOnUser = useCanToggleCommunicationDisableOnUser.canToggleCommunicationDisableOnUser;
      useCanToggleCommunicationDisableOnUser;
      if (stateFromStores != null) {
        id = tmp.id;
      }
      id1 = undefined;
      if (user != null) {
        id1 = user.id;
      }
      items = [UserStore, GuildStore, PermissionStore];
      return obj;
    });
    const items4 = [userId];
    const obj6 = guildId(stateFromStores[40]);
    const subscribeGuildMembers = obj6.useSubscribeGuildMembers({ [guildId]: items4 }, "GuildSettingsModalMemberEdit");
    [][0] = navigation;
    let tmp11 = null;
    if (null != currentUser) {
      tmp11 = null;
      if (null != stateFromStores) {
        tmp11 = null;
        if (null != user) {
          const obj7 = { children: items5 };
          const obj8 = { onClose, handleSuccessfulRemoval: tmp10, guild: stateFromStores, sortedGuildRoles: stateFromStores1, currentUser, user, navigation, contentContainerStyle };
          const merged = Object.assign(stateFromStoresObject1);
          items5 = [closure_18(GuildSettingsModalMemberEdit, obj8), closure_18(tmp(tmp2[41]).NavScrim, {})];
          tmp11 = closure_19(closure_20, obj7);
        }
      }
    }
    return tmp11;
  }
}
const View = react_native.View;
({ isGuildOwner: metroRequire, isGuildOwnerWithRequiredMfaLevel: metroImportDefault } = GuildRecord);
const isEveryoneRole = GuildRoleRecord.isEveryoneRole;
({ Permissions: closure_15, GuildFeatures: closure_16, GuildSettingsSections: closure_17 } = Constants);
({ jsx: closure_18, jsxs: closure_19, Fragment: closure_20 } = Fragment);
let obj = { form: { flex: 1 }, notMember: obj2, formContent: { paddingTop: 16 }, stackPadding: obj3, userInfo: { height: 63 }, avatar: { width: 40, height: 40 }, rowLabel: { flexDirection: "row" }, ctaButton: { marginTop: 8, marginBottom: 8 }, actionButtonLeft: { marginRight: 0, marginLeft: 0, paddingRight: 0, paddingLeft: 16 }, actionButtonRight: { marginRight: 0, marginLeft: 0, paddingRight: 16, paddingLeft: 0 }, actionButtonContainer: { flexBasis: "auto" } };
obj2 = { padding: nativeDefault.modules.mobile.TABLE_ROW_PADDING };
const createLegacyClassComponentStyles = createStyles.createLegacyClassComponentStyles;
obj3 = { paddingHorizontal: nativeDefault.modules.mobile.TABLE_ROW_PADDING };
let closure_21 = createLegacyClassComponentStyles(obj);
const PureComponent = react.PureComponent;
class RolesList extends PureComponent {
  constructor(isEditing) {
    const tmp = new RolesList(isEditing, new.target);
    tmp.state = { isEditingProp: isEditing.isEditing };
    return tmp;
  }
  static getDerivedStateFromProps(isEditing, isEditingProp) {
    isEditing = isEditing.isEditing;
    let tmp = null;
    if (isEditingProp.isEditingProp !== isEditing) {
      tmp = { isEditingProp: isEditing };
      const obj = { isEditingProp: isEditing };
    }
    return tmp;
  }
  render() {
    let closure_4;
    let currentUserId;
    let intl;
    let intl2;
    let sortedGuildRoles;
    let tmp;
    let tmp3;
    let valueResult;
    const props = this.props;
    const guild = props.guild;
    ({ sortedGuildRoles, roles: importDefault, currentUserId } = props);
    const onToggleRole = props.onToggleRole;
    if (props.isEditing) {
      let obj2 = currentUserId(onToggleRole[14]);
      const highestRole = obj2.getHighestRole(guild, currentUserId);
      const arr4 = require("module_12")(sortedGuildRoles);
      const found = arr4.filter((item) => !isEveryoneRole(item));
      const found1 = found.filter((managed) => !managed.managed);
      const found2 = found1.filter((item) => {
        const obj = PermissionUtilsAll;
        return obj.isRoleHigher(guild, currentUserId, closure_4, item);
      });
      const iter2 = found2.map((id) => {
        let closure_1;
        let obj2;
        const tmp = -1 !== importDefault.indexOf(id.id);
        importDefault = tmp;
        const obj = {
          checked: tmp,
          label: closure_1_18(require("RoleName"), obj2),
          onPress() {
            return onToggleRole(id.id, !closure_1);
          }
        };
        const TableCheckboxRow = guild(onToggleRole[16]).TableCheckboxRow;
        obj2 = { role: id, textVariant: "body-md/semibold", dotBackground: true, children: id.name };
        return closure_1_18(TableCheckboxRow, obj, id.id);
      });
      valueResult = iter2.value();
      tmp3 = onToggleRole;
    } else {
      tmp3 = onToggleRole;
      const arr = require("module_12")(sortedGuildRoles);
      const found3 = arr.filter((id) => importDefault.includes(id.id));
      const iter = found3.map((role) => {
        let obj2;
        const obj = { label: closure_1_18(require("RoleName"), obj2) };
        const TableRow = guild(onToggleRole[18]).TableRow;
        obj2 = { role, textVariant: "body-md/semibold", dotBackground: true, children: role.name };
        return closure_1_18(TableRow, obj, role.id);
      });
      const valueResult2 = iter.value();
      const push = valueResult2.push;
      let obj = { label: intl.string(guild(onToggleRole[19]).t["+riKdA"]), onPress: tmp };
      let TableRow = guild(onToggleRole[18]).TableRow;
      intl = guild(onToggleRole[19]).intl;
      push(closure_18(TableRow, obj, "addition"));
      valueResult = valueResult2;
    }
    const obj3 = { title: intl2.string(guild(tmp3[19]).t["LPJmL/"]), hasIcons: false, children: valueResult };
    const TableRowGroup = guild(tmp3[20]).TableRowGroup;
    intl2 = guild(tmp3[19]).intl;
    return closure_18(TableRowGroup, obj3);
  }
}
const prototype = RolesList.prototype;
RolesList.defaultProps = { roles: [] };
const PureComponent2 = react.PureComponent;
class GuildSettingsModalMemberEdit extends PureComponent2 {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    const member = applyArgumentsResult.props.member;
    let nick;
    if (member != null) {
      nick = member.nick;
    }
    applyArgumentsResult.state = { nick };
    applyArgumentsResult.handleChangeNickname = function handleChangeNickname(nick) {
      const obj = { nick };
      require.setState(obj);
    };
    applyArgumentsResult.handleSaveNickname = function handleSaveNickname() {
      if (null != require.state.nick) {
        let id1 = null;
        const changeNickname = GuildSettingsModalMembersActionCreatorsDefault.changeNickname;
        const id = tmp.props.guild.id;
        GuildSettingsModalMembersActionCreatorsDefault;
        if (require.props.currentUser.id !== require.props.user.id) {
          id1 = tmp.props.user.id;
        }
        changeNickname(id, id1, require.state.nick);
      }
    };
    applyArgumentsResult.handleStartEditingRoles = function handleStartEditingRoles() {
      const obj = GuildSettingsModalMembersActionCreatorsDefault;
      obj.startEditingRoles(require.props.guild.id, require.props.user.id);
    };
    applyArgumentsResult.handleToggleRole = function handleToggleRole(roleId, state) {
      const obj = GuildSettingsModalMembersActionCreatorsDefault;
      obj.toggleRole(roleId, state);
    };
    applyArgumentsResult.handleSetCommunicationDisabled = function handleSetCommunicationDisabled() {
      let guild;
      let user;
      ({ guild, user } = require.props);
      const obj = GuildDisableCommunicationActionCreators;
      const obj2 = { guildId: guild.id, userId: user.id };
      const result = obj.openDisableCommunication(obj2);
    };
    applyArgumentsResult.handleClearCommunicationDisabled = function handleClearCommunicationDisabled() {
      let guild;
      let user;
      ({ guild, user } = require.props);
      const obj = GuildDisableCommunicationActionCreators;
      const obj2 = { guildId: guild.id, userId: user.id };
      const result = obj.openEnableCommunication(obj2);
    };
    applyArgumentsResult.handleKick = function handleKick() {
      const props = require.props;
      navigation = props.navigation;
      const obj = { userId: props.user.id, onKick: props.handleSuccessfulRemoval };
      navigation.push(constants2.MEMBER_KICK, obj);
    };
    applyArgumentsResult.handleBan = function handleBan() {
      const props = require.props;
      navigation = props.navigation;
      const obj = { userId: props.user.id, onBan: props.handleSuccessfulRemoval };
      navigation.push(constants2.MEMBER_BAN, obj);
    };
    applyArgumentsResult.handleTransferOwnership = function handleTransferOwnership() {
      const props = require.props;
      const guild = props.guild;
      const features = guild.features;
      const user = props.user;
      const tmp = constants;
      if (!features.has(constants.VERIFIED)) {
        const features2 = guild.features;
        if (!features2.has(tmp.PARTNERED)) {
          const obj = TransferOwnershipModalActionCreatorsDefault;
          obj.open(guild, user);
        }
      }
      const obj2 = ToastUtils;
      const result = obj2.transferOwnershipProtected();
    };
    applyArgumentsResult.handleSaveMemberRoles = function handleSaveMemberRoles() {
      if (null != require.props.editRoles) {
        const obj = GuildSettingsModalMembersActionCreatorsDefault;
        obj.updateMemberRoles(require.props.guild.id, require.props.user.id, require.props.editRoles);
      }
    };
    applyArgumentsResult.handleCancelEditMemberRoles = function handleCancelEditMemberRoles() {
      const obj = GuildSettingsModalMembersActionCreatorsDefault;
      obj.stopEditingRoles();
    };
    return applyArgumentsResult;
  }
  componentDidMount() {
    this.updateNavigator();
  }
  componentDidUpdate(arg0) {
    this.updateNavigator(arg0);
  }
  updateNavigator(submitting) {
    let fn2;
    let isEditing;
    let onClose;
    const self = this;
    ({ submitting, isEditing, navigation, onClose } = this.props);
    const tmp = null != submitting && submitting === submitting.submitting && isEditing === submitting.isEditing && onClose === submitting.onClose;
    if (!tmp) {
      let fn;
      const setOptions = navigation.setOptions;
      if (submitting) {
        fn = () => null;
      } else if (isEditing) {
        fn = () => {
          let intl;
          const obj = { text: intl.string(intl8.t["ETE/oC"]), onPress: self.handleCancelEditMemberRoles };
          const HeaderActionButton = HeaderActionButton2.HeaderActionButton;
          intl = intl8.intl;
          return closure_18(HeaderActionButton, obj);
        };
      } else if (null != onClose) {
        let obj = self(6827);
        fn = obj.getHeaderCloseButton(onClose);
      }
      let obj2 = {
        headerLeft: fn,
        headerRight: fn2,
        headerTitle() {
            let formatToPlainString;
            let obj2;
            let obj3;
            let v7odxj;
            const obj = { title: formatToPlainString(v7odxj, obj2) };
            const NavigatorHeader = NavigatorHeader2.NavigatorHeader;
            const intl = intl8.intl;
            formatToPlainString = intl.formatToPlainString;
            obj2 = { user: obj3.getName(self.props.user) };
            v7odxj = intl8.t.v7odxj;
            obj3 = UserUtilsDefault;
            return closure_18(NavigatorHeader, obj);
          }
      };
      if (submitting) {
        fn2 = () => closure_1_18(self(dependencyMap[23]).HeaderSubmittingIndicator, {});
      } else if (isEditing) {
        fn2 = () => {
          let intl;
          const obj = { text: intl.string(intl8.t["R3BPH+"]), onPress: self.handleSaveMemberRoles };
          const HeaderActionButton = HeaderActionButton2.HeaderActionButton;
          intl = intl8.intl;
          return closure_18(HeaderActionButton, obj);
        };
      }
      setOptions(obj2);
    }
  }
  render() {
    let Stack;
    let TableRow2;
    let TableRow3;
    let TableRow4;
    let TableRow5;
    let Text;
    let TuAZuW;
    let canBan;
    let canChangeNick;
    let canDisableCommunication;
    let canKick;
    let canManageRoles;
    let currentUser;
    let editRoles;
    let formatToPlainString2;
    let formatToPlainString3;
    let guild;
    let intl2;
    let intl3;
    let intl4;
    let intl7;
    let isEditing;
    let items;
    let items1;
    let items2;
    let member;
    let obj11;
    let obj13;
    let obj15;
    let obj18;
    let obj22;
    let obj23;
    let obj25;
    let obj26;
    let obj3;
    let obj30;
    let tmp23Result5;
    let tmp23Result6;
    let tmp23Result7;
    let tmp23Result8;
    let user;
    let yOiJHB;
    const self = this;
    const tmp = closure_21(this.context);
    let str = this.state.nick;
    ({ user, guild, member, editRoles, currentUser, isEditing, canChangeNick, canManageRoles, canKick, canBan, canDisableCommunication } = this.props);
    if (null == member) {
      const obj2 = { style: tmp.notMember, children: closure_18(Text, obj3) };
      obj3 = { variant: "body-md/normal", color: "text-muted", children: intl7.string(intl8.t.UsD2YP) };
      Text = Text_Text.Text;
      intl7 = intl8.intl;
      return closure_18(View, obj2);
    } else {
      const obj4 = { style: tmp.rowLabel, children: items };
      const obj5 = { variant: "body-sm/medium", children: obj30.getUserTag(user) };
      const Text2 = Text_Text.Text;
      obj30 = UserUtilsDefault;
      items = [closure_18(Text2, obj5), ];
      let tmp20Result = null;
      const tmp19 = View;
      if (user.bot) {
        const obj = { verified: user.isVerifiedBot() };
        const tmp23Result = BotTagDefault;
        tmp20Result = tmp20(tmp23Result, obj);
      }
      items[1] = tmp20Result;
      let tmp7 = null;
      const tmp18Result = closure_19(tmp19, obj4);
      if (null != member) {
        let tmp20Result3;
        const tmp21Result = CommunicationDisabledUtils;
        const result = tmp21Result.isMemberCommunicationDisabled(member);
        const TableRowGroup = tmp21(6890).TableRowGroup;
        const obj6 = { hasIcons: false, children: null };
        const TableRow = tmp21(6799).TableRow;
        const obj7 = { variant: "danger", label: null, onPress: null };
        const intl = tmp21(1113).intl;
        const formatToPlainString = intl.formatToPlainString;
        const t = tmp21(1113).t;
        if (result) {
          const RuL6o7 = t.RuL6o7;
          const obj8 = { user: tmp23Result5.getName(user) };
          tmp23Result5 = UserUtilsDefault;
          obj7.label = formatToPlainString(RuL6o7, obj8);
          obj7.onPress = self.handleClearCommunicationDisabled;
          obj6.children = closure_18(TableRow, obj7);
          tmp20Result3 = tmp20(TableRowGroup, obj6);
        } else {
          const FN7NIS = t.FN7NIS;
          const obj9 = { user: tmp23Result6.getName(user) };
          tmp23Result6 = UserUtilsDefault;
          obj7.label = formatToPlainString(FN7NIS, obj9);
          obj7.onPress = self.handleSetCommunicationDisabled;
          obj6.children = closure_18(TableRow, obj7);
          tmp20Result3 = tmp20(TableRowGroup, obj6);
        }
        tmp7 = tmp20Result3;
      }
      const bot = metroRequire(guild, user) || !metroImportDefault(guild, currentUser) || user.bot;
      let tmp20Result4;
      if (!bot) {
        const obj10 = { hasIcons: false, children: closure_18(TableRow2, obj11) };
        const TableRowGroup2 = tmp21(6890).TableRowGroup;
        obj11 = { variant: "danger", label: intl2.string(intl8.t.Z5s7PM), onPress: self.handleTransferOwnership };
        TableRow2 = tmp21(6799).TableRow;
        intl2 = tmp21(1113).intl;
        tmp20Result4 = tmp20(TableRowGroup2, obj10);
      }
      const obj12 = { style: tmp.form, contentContainerStyle: items1, children: closure_19(Stack, obj13) };
      items1 = [tmp.formContent, self.props.contentContainerStyle];
      const Form = tmp21(8182).Form;
      obj13 = { style: tmp.stackPadding, spacing: nativeDefault.space.PX_24, children: items2 };
      Stack = tmp21(5706).Stack;
      const obj14 = { hasIcons: true, children: closure_18(TableRow3, obj15) };
      const TableRowGroup3 = tmp21(6890).TableRowGroup;
      obj15 = { icon: closure_18(native.Avatar, obj18), label: tmp18Result };
      TableRow3 = tmp21(6799).TableRow;
      obj18 = { style: tmp.avatar, user, guildId: guild.id };
      items2 = [closure_18(TableRowGroup3, obj14), , , , , , ];
      if (!canChangeNick) {
        canChangeNick = currentUser.id === user.id;
      }
      if (canChangeNick) {
        const obj19 = { label: intl3.string(intl8.t["621LJD"]), value: str, placeholder: intl4.string(intl8.t.h7UKXj), onChange: null, onBlur: null, maxLength: 32, errorMessage: tmp3 };
        const TextInput = tmp21(6912).TextInput;
        intl3 = tmp21(1113).intl;
        if (str == null) {
          str = "";
        }
        intl4 = tmp21(1113).intl;
        ({ handleChangeNickname: obj16.onChange, handleSaveNickname: obj16.onBlur } = self);
        canChangeNick = tmp20(TextInput, obj19);
      }
      items2[1] = canChangeNick;
      if (canManageRoles) {
        const obj20 = { guild, sortedGuildRoles: tmp2, roles: editRoles, currentUserId: currentUser.id, isEditing, onToggleRole: null, onStartEditing: null };
        const tmp13 = RolesList;
        if (!isEditing) {
          editRoles = member.roles;
        }
        if (editRoles == null) {
          editRoles = [];
        }
        ({ handleToggleRole: obj17.onToggleRole, handleStartEditingRoles: obj17.onStartEditing } = self);
        canManageRoles = tmp20(tmp13, obj20);
      }
      items2[2] = canManageRoles;
      if (canDisableCommunication) {
        canDisableCommunication = tmp7;
      }
      items2[3] = canDisableCommunication;
      if (canKick) {
        const obj21 = { hasIcons: false, children: closure_18(TableRow4, obj22) };
        const TableRowGroup4 = tmp21(6890).TableRowGroup;
        obj22 = { variant: "danger", label: formatToPlainString2(yOiJHB, obj23), onPress: self.handleKick };
        TableRow4 = tmp21(6799).TableRow;
        const intl5 = tmp21(1113).intl;
        formatToPlainString2 = intl5.formatToPlainString;
        obj23 = { user: tmp23Result7.getName(user) };
        yOiJHB = tmp21(1113).t.yOiJHB;
        tmp23Result7 = UserUtilsDefault;
        canKick = tmp20(TableRowGroup4, obj21);
      }
      items2[4] = canKick;
      if (canBan) {
        const obj24 = { hasIcons: false, children: closure_18(TableRow5, obj25) };
        const TableRowGroup5 = tmp21(6890).TableRowGroup;
        obj25 = { variant: "danger", label: formatToPlainString3(TuAZuW, obj26), onPress: self.handleBan };
        TableRow5 = tmp21(6799).TableRow;
        const intl6 = tmp21(1113).intl;
        formatToPlainString3 = intl6.formatToPlainString;
        obj26 = { user: tmp23Result8.getName(user) };
        TuAZuW = tmp21(1113).t.TuAZuW;
        tmp23Result8 = UserUtilsDefault;
        canBan = tmp20(TableRowGroup5, obj24);
      }
      items2[5] = canBan;
      items2[6] = tmp20Result4;
      return closure_18(Form, obj12);
    }
  }
}
const prototype2 = GuildSettingsModalMemberEdit.prototype;
GuildSettingsModalMemberEdit.contextType = native2.ThemeContext;
let result = size.fileFinishedImporting("modules/guild_settings/native/GuildSettingsModalMemberEdit.tsx");

export default function MemberModalEdit(onClose) {
  let guildId;
  let items1;
  let userId;
  onClose = onClose.onClose;
  const onRemove = onClose.onRemove;
  ({ guildId, userId } = onClose);
  let tmp = onRemove(6661)(guildId);
  let closure_2 = tmp;
  const items = [onClose, onRemove, tmp];
  const memo = react.useMemo(() => {
    let closure_0 = closure_2;
    closure_2 = onRemove;
    let obj = {
      render(arg0) {
        const obj = { onClose, guildId };
        const merged = Object.assign(arg0);
        return closure_2_18(closure_2_24, obj);
      }
    };
    return {
      [closure_2_17.MEMBER_EDIT]: obj,
      [closure_2_17.MEMBER_KICK]: {
        headerTitle() {
          return null;
        },
        render(arg0) {
          const obj = { guildId, onKick };
          const tmp = onClose(closure_2_3[42]);
          const merged = Object.assign(arg0);
          return closure_2_18(tmp, obj);
        }
      },
      [closure_2_17.MEMBER_BAN]: {
        headerTitle() {
          return null;
        },
        render(arg0) {
          const obj = { guildId, onBan };
          const tmp = onClose(closure_2_3[43]);
          const merged = Object.assign(arg0);
          return closure_2_18(tmp, obj);
        }
      }
    };
  }, items);
  let obj = { screens: memo, initialRouteName: constants3.MEMBER_EDIT, initialRouteStack: items1 };
  items1 = [{ name: constants3.MEMBER_EDIT, params: { userId } }];
  const obj2 = { name: constants3.MEMBER_EDIT, params: { userId } };
  return closure_18(onClose(7311).Navigator, obj);
};
export { GuildSettingsModalMemberEditScene };
