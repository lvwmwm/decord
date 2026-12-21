// Module ID: 15234
// Function ID: 15235
// Name: createConjureProjectLinkEmbed
// Dependencies: [17, 13307, 5299, 575, 11189, 5692, 12239, 8518, 1114, 4434, 13309, 12245, 12241, 2]
// Exports: default

// Module 15234 (createConjureProjectLinkEmbed)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ConjureGuildExperiment from "ConjureGuildExperiment" /* 5692 */;
import getEmbedThemeColorsDefault from "getEmbedThemeColors" /* 8518 */;
import conjureDefaultAppIcon2 from "conjureDefaultAppIcon" /* 11189 */;
import conjureProjectLinkCard2 from "conjureProjectLinkCard" /* 12239 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 12241 */;
import conjureProjectLinkExpansion from "conjureProjectLinkExpansion" /* 12245 */;
import CodedLinksConstants from "CodedLinksConstants" /* 13307 */;
import CodedLinksTypes from "CodedLinksTypes" /* 13309 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const processColor = react_native.processColor;
const CodedLinkExtendedType = CodedLinksConstants.CodedLinkExtendedType;
let obj = { titleColor: nativeDefault.colors.TEXT_STRONG, bodyTextColor: nativeDefault.colors.TEXT_SUBTLE, headerColor: nativeDefault.colors.TEXT_MUTED, coverBackgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, tagBackgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, tagCoverBackgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, tagTextColor: nativeDefault.colors.TEXT_DEFAULT };
let closure_5 = createStyles.createNativeStyleProperties(obj);
const result = size.fileFinishedImporting("modules/conjure/share/native/createConjureProjectLinkEmbed.tsx");

export default function createConjureProjectLinkEmbed(applicationId, ticket, theme, channelId, arg4) {
  let INFO_ONLY;
  let character;
  let color;
  let coverImageURL;
  let creatorAvatarUrl;
  let formatToPartsResult;
  let id;
  let name;
  let obj6;
  let projectTypes;
  let stringResult1;
  let stringResult2;
  let stringResult3;
  let tmp25;
  let tmp31;
  let tmp34Result;
  let tmp35;
  let tmpResult3;
  let obj = ConjureGuildExperiment;
  if (obj.hasConjureGuildWithoutExposure("createConjureProjectLinkEmbed")) {
    const tmpResult = conjureProjectLinkCard2;
    const conjureProjectLinkCard = tmpResult.readConjureProjectLinkCard(applicationId, ticket, channelId);
    if (null == conjureProjectLinkCard) {
      return null;
    } else {
      const tmp9 = "no_access" === conjureProjectLinkCard.type || "expired" === conjureProjectLinkCard.type;
      const tmp12 = closure_5(theme);
      let obj2 = { extendedType: CodedLinkExtendedType.CONJURE_PROJECT_EMBED, type: null, headerText: null, applicationId, embedCanBeTapped: false };
      const merged = Object.assign(getEmbedThemeColorsDefault(theme).baseColors);
      const merged1 = Object.assign(tmp12);
      if (tmp9) {
        let mQma36;
        const intl5 = tmp(1114).intl;
        const string = intl5.string;
        if ("expired" === conjureProjectLinkCard.type) {
          mQma36 = tmp13(4434).wahvH2;
        } else {
          mQma36 = tmp13(4434).mQma36;
        }
        const stringResult = string(mQma36);
        const obj3 = { displayType: CodedLinksTypes.ConjureProjectEmbedDisplayType.NO_ACCESS, title: null, description: null, descriptionExpanded: false, creatorContent: null, creatorAvatarUrl: null, projectTypes: [], noticeText: stringResult, iconUrl: null, iconFallback: null, coverUrl: null, installLabel: null, remixLabel: null, accessibilityLabel: stringResult };
        const merged2 = Object.assign(obj2);
        return obj3;
      } else {
        const application = conjureProjectLinkCard.application;
        let iconURL = application.getIconURL(80);
        if (iconURL == null) {
          iconURL = null;
        }
        let str3;
        if (application.description != null) {
          str3 = str2.trim();
        }
        if (str3 == null) {
          str3 = "";
        }
        let tmp21 = null;
        if ("ready" === conjureProjectLinkCard.type) {
          tmp21 = conjureProjectLinkCard;
        }
        const obj4 = {
          displayType: INFO_ONLY,
          title: application.name,
          description: tmp25,
          descriptionExpanded: tmpResult3.isConjureProjectLinkDescriptionExpanded(arg4, applicationId),
          creatorContent: formatToPartsResult,
          creatorAvatarUrl,
          projectTypes: projectTypes.map((type) => {
                  let obj2;
                  const obj = { type, label: obj2.conjureSharedProjectTypeLabel(type) };
                  obj2 = conjureSharedProjectSurfaces;
                  return obj;
                }),
          noticeText: stringResult1,
          iconUrl: iconURL,
          iconFallback: tmp31,
          coverUrl: coverImageURL,
          installLabel: stringResult2,
          remixLabel: stringResult3,
          accessibilityLabel: application.name
        };
        const merged3 = Object.assign(obj2);
        if (null != tmp21) {
          INFO_ONLY = tmp(13309).ConjureProjectEmbedDisplayType.READY;
        } else {
          INFO_ONLY = tmp(13309).ConjureProjectEmbedDisplayType.INFO_ONLY;
        }
        tmp25 = null;
        if ("" !== str3) {
          tmp25 = str3;
        }
        let creatorName;
        tmpResult3 = conjureProjectLinkExpansion;
        if (tmp21 != null) {
          creatorName = tmp21.creatorName;
        }
        formatToPartsResult = null;
        if (null != creatorName) {
          const intl = tmp(1114).intl;
          const obj5 = { name: tmp21.creatorName, nameOnClick: obj6 };
          obj6 = { action: "bindUserMenu", userId: tmp21.ownerId, linkColor: tmp12.titleColor, roleColor: null, roleColors: null, shouldShowRoleDot: false, messageChannelId: channelId.channelId, fontId: null };
          formatToPartsResult = intl.formatToParts(tmp13(4434).dMdop9, obj5);
        }
        creatorAvatarUrl = undefined;
        if (tmp21 != null) {
          creatorAvatarUrl = tmp21.creatorAvatarUrl;
        }
        if (creatorAvatarUrl == null) {
          creatorAvatarUrl = null;
        }
        projectTypes = undefined;
        if (tmp21 != null) {
          projectTypes = tmp21.projectTypes;
        }
        if (projectTypes == null) {
          projectTypes = [];
        }
        stringResult1 = null;
        if (null == tmp21) {
          const intl2 = tmp(1114).intl;
          stringResult1 = intl2.string(tmp13(4434)["2DSRxV"]);
        }
        tmp31 = null;
        if (null == iconURL) {
          ({ id, name } = application);
          const tmpResult4 = conjureDefaultAppIcon2;
          const getConjureDefaultAppIconColors = tmpResult4.getConjureDefaultAppIconColors;
          const conjureDefaultAppIcon = tmpResult4.getConjureDefaultAppIcon(id, name);
          ({ color, character } = conjureDefaultAppIcon);
          const internal = tmp13(575).internal;
          const conjureDefaultAppIconColors = getConjureDefaultAppIconColors(color, internal.resolveSemanticColor(theme, tmp13(575).colors.BACKGROUND_BASE_LOWER));
          const foregroundColor = conjureDefaultAppIconColors.foregroundColor;
          const obj7 = { character, backgroundColor: tmp35, foregroundColor: tmp34Result };
          tmp35 = processColor(conjureDefaultAppIconColors.backgroundColor);
          const tmp34 = processColor;
          if (tmp35 == null) {
            tmp35 = null;
          }
          tmp34Result = tmp34(foregroundColor);
          if (tmp34Result == null) {
            tmp34Result = null;
          }
          tmp31 = obj7;
        }
        coverImageURL = application.getCoverImageURL(1024);
        if (coverImageURL == null) {
          coverImageURL = null;
        }
        let canRemix;
        if (tmp21 != null) {
          canRemix = tmp21.canRemix;
        }
        stringResult2 = null;
        if (true === canRemix) {
          const intl3 = tmp(1114).intl;
          stringResult2 = intl3.string(tmp13(4434).XWgAfc);
        }
        let canMakeYourOwn;
        if (tmp21 != null) {
          canMakeYourOwn = tmp21.canMakeYourOwn;
        }
        stringResult3 = null;
        if (true === canMakeYourOwn) {
          const intl4 = tmp(1114).intl;
          stringResult3 = intl4.string(tmp13(4434)["wjP/aC"]);
        }
        return obj4;
      }
    }
  } else {
    return null;
  }
};
