// Module ID: 21112
// Function ID: 21113
// Name: GuildSettingsModalIntegrationApplication
// Dependencies: [5, 19, 5330, 21113, 1071, 21, 5398, 575, 1509, 21114, 21044, 15340, 9448, 21115, 504, 5599, 8421, 5925, 12478, 6122, 1419, 5926, 6144, 1114, 11, 11284, 15431, 7114, 7023, 7035, 11172, 7036, 21116, 21117, 21053, 21139, 21141, 21143, 7576, 2]
// Exports: default

// Module 21112 (GuildSettingsModalIntegrationApplication)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import openGuildSettingsRemoveAppAlertDefault from "openGuildSettingsRemoveAppAlert" /* 21143 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import GuildSettingsIntegrationsStore from "GuildSettingsIntegrationsStore" /* 21113 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let navigation;

let c10;
let c9;
let metroImportAll;
let obj2;
let obj3;
let size;
const Permissions = Constants.Permissions;
({ jsx: metroImportAll, jsxs: c9, Fragment: c10 } = Fragment);
let createStyles = createStyles_mod;
let obj = { form: obj2, formContent: obj3, icon: size, headerText: { flexShrink: 1 } };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
createStyles = createStyles.createStyles;
obj3 = { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_12 };
size = { width: 48, height: 48, borderRadius: nativeDefault.radii.md };
let closure_11 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/guild_settings/integrations/native/GuildSettingsModalIntegrationApplication.tsx");

export default function GuildSettingsModalIntegrationApplication(applicationId) {
  let Stack;
  let TableRow;
  let TableRow2;
  let TableRowIcon;
  let formatToPlainString;
  let gcdJ8J;
  let intl2;
  let intl4;
  let items10;
  let items11;
  let items12;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let obj16;
  let obj20;
  let obj23;
  let obj24;
  let obj30;
  let obj4;
  let obj9;
  let tmp2Result2;
  let tmp5Result10;
  let tmp5Result11;
  applicationId = applicationId.applicationId;
  navigation = undefined;
  let guild;
  let integration;
  let closure_5;
  let name;
  const contentContainerStyle = applicationId.contentContainerStyle;
  let tmp = closure_11();
  const tmp2 = navigation;
  const tmp3 = integration;
  let obj = navigation(integration[8]);
  navigation = obj.useNavigation();
  const tmp6 = guild(integration[9])(applicationId);
  guild = tmp6.guild;
  integration = tmp6.integration;
  const isRemoved = tmp6.isRemoved;
  let application;
  if (integration != null) {
    application = integration.application;
  }
  let id;
  const tmp5Result = guild(tmp3[10]);
  if (guild != null) {
    id = guild.id;
  }
  const items = [applicationId];
  const tmp5ResultResult = tmp5Result(id, items);
  const hasItem = tmp5ResultResult.includes(applicationId);
  let obj2 = { applicationId, shouldFetch: true, entryPoint: "server_integrations", location: "GuildSettingsModalIntegrationApplication", onBeforeOpen: tmp5(tmp3[12]).close };
  const tmp5Result7 = guild(tmp3[11]);
  const tmp5Result1Result = tmp5Result7(obj2);
  closure_5 = tmp5Result1Result;
  const tmp13 = guild(tmp3[13])(guild, application);
  const items1 = [closure_5];
  const items2 = [guild];
  name = undefined;
  const tmp2Result = tmp2(tmp3[14]);
  const stateFromStores = tmp2Result.useStateFromStores(items1, () => PermissionStore.can(Permissions.MANAGE_ROLES, guild), items2);
  if (application != null) {
    name = application.name;
  }
  const items3 = [name, navigation];
  const layoutEffect = application.useLayoutEffect(() => {
    if (null != name) {
      const obj = { title: tmp };
      navigation.setOptions(obj);
    }
  }, items3);
  const items4 = [isRemoved, navigation];
  const effect = application.useEffect(() => {
    const tmp = isRemoved;
    if (tmp) {
      navigation.goBack();
    }
  }, items4);
  if (null != guild) {
    if (null != integration) {
      if (null != application) {
        let tmp21Result;
        let stringResult;
        let userTag = null;
        if (null != integration.user) {
          const tmp5Result8 = guild(tmp3[15]);
          userTag = tmp5Result8.getUserTag(integration.user);
        }
        let obj3 = { style: tmp.form, contentContainerStyle: items5, children: closure_9(Stack, obj4) };
        items5 = [tmp.formContent, contentContainerStyle];
        const Form = tmp2(tmp3[16]).Form;
        obj4 = { spacing: tmp5(tmp3[7]).space.PX_24, children: items11 };
        Stack = tmp2(tmp3[17]).Stack;
        const obj5 = { spacing: guild(tmp3[7]).space.PX_16, children: items10 };
        const Stack2 = tmp2(tmp3[17]).Stack;
        const obj6 = { direction: "horizontal", align: "center", spacing: guild(tmp3[7]).space.PX_16, children: items6 };
        const Stack3 = tmp2(tmp3[17]).Stack;
        const tmp20 = closure_10;
        if (hasItem) {
          const obj7 = { application, size: 48 };
          tmp21Result = tmp21(tmp5(tmp3[18]), obj7);
        } else {
          const obj8 = { source: tmp5Result10.getApplicationIconSource(obj9), style: tmp.icon };
          obj9 = { id: null, icon: null, size: 48 };
          ({ id: obj12.id, icon: obj12.icon } = application);
          const tmp5Result9 = guild(tmp3[19]);
          tmp5Result10 = guild(tmp3[20]);
          tmp21Result = tmp21(tmp5Result9, obj8);
        }
        items6 = [tmp21Result, ];
        const obj10 = { spacing: guild(tmp3[7]).space.PX_4, style: tmp.headerText, children: items7 };
        const Stack4 = tmp2(tmp3[17]).Stack;
        const obj11 = { variant: "heading-lg/semibold", children: application.name };
        items7 = [closure_8(tmp2(tmp3[21]).Text, obj11), , ];
        const obj13 = { direction: "horizontal", align: "center", spacing: guild(tmp3[7]).space.PX_4, children: items8 };
        const Stack5 = tmp2(tmp3[17]).Stack;
        const obj14 = { size: "xs", color: guild(tmp3[7]).colors.ICON_MUTED };
        const ClockIcon = tmp2(tmp3[22]).ClockIcon;
        items8 = [closure_8(ClockIcon, obj14), ];
        const obj15 = { variant: "body-sm/medium", color: "text-muted", children: formatToPlainString(gcdJ8J, obj16) };
        const Text = tmp2(tmp3[21]).Text;
        const intl = tmp2(tmp3[23]).intl;
        formatToPlainString = intl.formatToPlainString;
        obj16 = { timestamp: tmp5Result11.extractTimestamp(integration.id) };
        gcdJ8J = tmp2(tmp3[23]).t.gcdJ8J;
        tmp5Result11 = guild(tmp3[24]);
        items8[1] = closure_8(Text, obj15);
        items7[1] = closure_9(Stack5, obj13);
        let tmp19Result = null;
        if (null != userTag) {
          const obj17 = { direction: "horizontal", align: "center", spacing: guild(tmp3[7]).space.PX_4, children: items9 };
          const Stack6 = tmp2(tmp3[17]).Stack;
          const obj18 = { size: "xs", color: guild(tmp3[7]).colors.ICON_MUTED };
          const UserIcon = tmp2(tmp3[25]).UserIcon;
          items9 = [closure_8(UserIcon, obj18), ];
          const obj19 = { variant: "body-sm/medium", color: "text-muted", children: intl2.formatToPlainString(tmp2(tmp3[23]).t.qE7oqs, obj20) };
          const Text2 = tmp2(tmp3[21]).Text;
          intl2 = tmp2(tmp3[23]).intl;
          obj20 = { user: userTag };
          items9[1] = closure_8(Text2, obj19);
          tmp19Result = tmp19(Stack6, obj17);
        }
        items7[2] = tmp19Result;
        items6[1] = closure_9(Stack4, obj10);
        items10 = [closure_9(Stack3, obj6), ];
        let tmp21Result4 = null;
        if (null != application.description) {
          tmp21Result4 = null;
          if ("" !== application.description) {
            const obj21 = { bio: application.description, guildId: guild.id, lineClamp: 6 };
            tmp21Result4 = tmp21(tmp5(tmp3[26]), obj21);
          }
        }
        items10[1] = tmp21Result4;
        items11 = [closure_9(Stack2, obj5), , , , , ];
        let tmp21Result5 = null;
        if (null != tmp5Result1Result) {
          const obj22 = { hasIcons: true, children: closure_8(TableRow, obj23) };
          const TableRowGroup = tmp2(tmp3[27]).TableRowGroup;
          obj23 = {
            icon: closure_8(TableRowIcon, obj24),
            label: tmp5Result1Result.label,
            trailing: closure_8(tmp2(tmp3[31]).TableRowArrow, {}),
            onPress: isRemoved(function*(arg0, value) {
                      let c2;
                      let v1;
                      if (integration === 2) {
                        integration = 3;
                        throw new TypeError("Generator functions may not be called on executing generators");
                      } else if (tmp2 === 3) {
                        if (arg0 === 1) {
                          throw value;
                        } else if (arg0 === 2) {
                          const obj2 = { value, done: true };
                          return obj2;
                        } else {
                          return { value: "JSON", done: null };
                        }
                      } else {
                        try {
                          integration = 2;
                          if (0 === guild) {
                            if (arg0 === 1) {
                              integration = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              integration = 3;
                              const obj3 = { value, done: true };
                              return obj3;
                            } else {
                              let closure_0 = tmp3;
                              const tmp9 = guild(integration[32]);
                              guild = 1;
                              integration = 1;
                              const obj4 = { value: tmp9(name.hasChanges()), done: false };
                              return obj4;
                            }
                          } else if (arg0 === 1) {
                            integration = 3;
                            throw value;
                          } else if (arg0 === 2) {
                            integration = 3;
                            const obj = { value, done: true };
                            return obj;
                          } else {
                            if (value) {
                              closure_128_5.onEdit();
                            }
                            integration = 3;
                            return { value: "JSON", done: null };
                          }
                        } catch (tmp11) {
                          integration = 3;
                          throw tmp11;
                        }
                      }
                    })
          };
          TableRow = tmp2(tmp3[28]).TableRow;
          obj24 = { IconComponent: tmp2(tmp3[30]).MagicWandIcon };
          TableRowIcon = tmp2(tmp3[29]).TableRowIcon;
          tmp21Result5 = tmp21(TableRowGroup, obj22);
        }
        items11[1] = tmp21Result5;
        let tmp21Result6 = null;
        if (stateFromStores) {
          const obj25 = { guildId: guild.id, application, hasCommandsScope: tmp2Result2.integrationHasCommandsScope(integration) };
          const tmp5Result12 = guild(tmp3[33]);
          tmp2Result2 = tmp2(tmp3[34]);
          tmp21Result6 = tmp21(tmp5Result12, obj25);
        }
        items11[2] = tmp21Result6;
        const obj26 = { guild, application, integration };
        items11[3] = closure_8(guild(tmp3[35]), obj26);
        const obj27 = { guild, applicationId: application.id };
        items11[4] = closure_8(guild(tmp3[36]), obj27);
        const TableRowGroup2 = tmp2(tmp3[27]).TableRowGroup;
        const intl3 = tmp2(tmp3[23]).intl;
        const string = intl3.string;
        const t = tmp2(tmp3[23]).t;
        if (tmp13) {
          stringResult = string(t.hdneL4);
        } else {
          stringResult = string(t.xRCMqx);
        }
        const obj28 = { children: items12 };
        const obj29 = { hasIcons: false, helperText: stringResult, children: closure_8(TableRow2, obj30) };
        obj30 = {
          variant: "danger",
          label: intl4.string(tmp2(tmp3[23]).t.ebGf4m),
          disabled: !tmp13,
          onPress() {
                  let obj2;
                  const obj = { guildId: guild.id, app: obj2 };
                  obj2 = { integrationId: integration.id, application, integration };
                  return openGuildSettingsRemoveAppAlertDefault(obj);
                }
        };
        TableRow2 = tmp2(tmp3[28]).TableRow;
        intl4 = tmp2(tmp3[23]).intl;
        items11[5] = closure_8(TableRowGroup2, obj29);
        items12 = [closure_8(Form, obj3), closure_8(tmp2(tmp3[38]).NavScrim, {})];
        return closure_9(tmp20, obj28);
      }
    }
  }
  return null;
};
