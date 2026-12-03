// Module ID: 14659
// Function ID: 14660
// Name: createConjureProjectLinkEmbed
// Dependencies: [17, 12684, 5154, 575, 11555, 11653, 8339, 1112, 4356, 12686, 11657, 11654, 2]
// Exports: default

// Module 14659 (createConjureProjectLinkEmbed)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import getEmbedThemeColorsDefault from "getEmbedThemeColors" /* 8339 */;
import conjureDefaultAppIcon2 from "conjureDefaultAppIcon" /* 11555 */;
import conjureProjectLinkCard2 from "conjureProjectLinkCard" /* 11653 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 11654 */;
import conjureProjectLinkExpansion from "conjureProjectLinkExpansion" /* 11657 */;
import CodedLinksConstants from "CodedLinksConstants" /* 12684 */;
import CodedLinksTypes from "CodedLinksTypes" /* 12686 */;
import createStyles from "createStyles" /* 5154 */;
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
  let tmp20;
  let tmp26;
  let tmp29Result;
  let tmp30;
  let tmpResult;
  let obj = conjureProjectLinkCard2;
  const conjureProjectLinkCard = obj.readConjureProjectLinkCard(applicationId, ticket, channelId);
  if (null == conjureProjectLinkCard) {
    return null;
  } else {
    const tmp4 = "no_access" === conjureProjectLinkCard.type || "expired" === conjureProjectLinkCard.type;
    const tmp7 = closure_5(theme);
    let obj2 = { extendedType: CodedLinkExtendedType.CONJURE_PROJECT_EMBED, type: null, headerText: null, applicationId, embedCanBeTapped: false };
    const merged = Object.assign(getEmbedThemeColorsDefault(theme).baseColors);
    const merged1 = Object.assign(tmp7);
    if (tmp4) {
      let mQma36;
      const intl5 = tmp(1112).intl;
      const string = intl5.string;
      if ("expired" === conjureProjectLinkCard.type) {
        mQma36 = tmp8(4356).wahvH2;
      } else {
        mQma36 = tmp8(4356).mQma36;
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
      let tmp16 = null;
      if ("ready" === conjureProjectLinkCard.type) {
        tmp16 = conjureProjectLinkCard;
      }
      const obj4 = {
        displayType: INFO_ONLY,
        title: application.name,
        description: tmp20,
        descriptionExpanded: tmpResult.isConjureProjectLinkDescriptionExpanded(arg4, applicationId),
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
        iconFallback: tmp26,
        coverUrl: coverImageURL,
        installLabel: stringResult2,
        remixLabel: stringResult3,
        accessibilityLabel: application.name
      };
      const merged3 = Object.assign(obj2);
      if (null != tmp16) {
        INFO_ONLY = tmp(12686).ConjureProjectEmbedDisplayType.READY;
      } else {
        INFO_ONLY = tmp(12686).ConjureProjectEmbedDisplayType.INFO_ONLY;
      }
      tmp20 = null;
      if ("" !== str3) {
        tmp20 = str3;
      }
      let creatorName;
      tmpResult = conjureProjectLinkExpansion;
      if (tmp16 != null) {
        creatorName = tmp16.creatorName;
      }
      formatToPartsResult = null;
      if (null != creatorName) {
        const intl = tmp(1112).intl;
        const obj5 = { name: tmp16.creatorName, nameOnClick: obj6 };
        obj6 = { action: "bindUserMenu", userId: tmp16.ownerId, linkColor: tmp7.titleColor, roleColor: null, roleColors: null, shouldShowRoleDot: false, messageChannelId: channelId.channelId, fontId: null };
        formatToPartsResult = intl.formatToParts(tmp8(4356).dMdop9, obj5);
      }
      creatorAvatarUrl = undefined;
      if (tmp16 != null) {
        creatorAvatarUrl = tmp16.creatorAvatarUrl;
      }
      if (creatorAvatarUrl == null) {
        creatorAvatarUrl = null;
      }
      projectTypes = undefined;
      if (tmp16 != null) {
        projectTypes = tmp16.projectTypes;
      }
      if (projectTypes == null) {
        projectTypes = [];
      }
      stringResult1 = null;
      if (null == tmp16) {
        const intl2 = tmp(1112).intl;
        stringResult1 = intl2.string(tmp8(4356)["2DSRxV"]);
      }
      tmp26 = null;
      if (null == iconURL) {
        ({ id, name } = application);
        const tmpResult2 = conjureDefaultAppIcon2;
        const getConjureDefaultAppIconColors = tmpResult2.getConjureDefaultAppIconColors;
        const conjureDefaultAppIcon = tmpResult2.getConjureDefaultAppIcon(id, name);
        ({ color, character } = conjureDefaultAppIcon);
        const internal = tmp8(575).internal;
        const conjureDefaultAppIconColors = getConjureDefaultAppIconColors(color, internal.resolveSemanticColor(theme, tmp8(575).colors.BACKGROUND_BASE_LOWER));
        const foregroundColor = conjureDefaultAppIconColors.foregroundColor;
        const obj7 = { character, backgroundColor: tmp30, foregroundColor: tmp29Result };
        tmp30 = processColor(conjureDefaultAppIconColors.backgroundColor);
        const tmp29 = processColor;
        if (tmp30 == null) {
          tmp30 = null;
        }
        tmp29Result = tmp29(foregroundColor);
        if (tmp29Result == null) {
          tmp29Result = null;
        }
        tmp26 = obj7;
      }
      coverImageURL = application.getCoverImageURL(1024);
      if (coverImageURL == null) {
        coverImageURL = null;
      }
      let canRemix;
      if (tmp16 != null) {
        canRemix = tmp16.canRemix;
      }
      stringResult2 = null;
      if (true === canRemix) {
        const intl3 = tmp(1112).intl;
        stringResult2 = intl3.string(tmp8(4356).XWgAfc);
      }
      let canMakeYourOwn;
      if (tmp16 != null) {
        canMakeYourOwn = tmp16.canMakeYourOwn;
      }
      stringResult3 = null;
      if (true === canMakeYourOwn) {
        const intl4 = tmp(1112).intl;
        stringResult3 = intl4.string(tmp8(4356).ORN9V2);
      }
      return obj4;
    }
  }
};
