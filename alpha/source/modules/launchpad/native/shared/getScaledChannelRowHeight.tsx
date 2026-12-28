// Module ID: 19983
// Function ID: 19984
// Name: getScaledChannelRowHeight
// Dependencies: [19981, 2]
// Exports: default

// Module 19983 (getScaledChannelRowHeight)
import getLayoutStylesDefault from "getLayoutStyles" /* 19981 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/launchpad/native/shared/getScaledChannelRowHeight.tsx");

export default function getScaledChannelRowHeight(arg0) {
  const tmp = getLayoutStylesDefault();
  return Math.max(Math.max(arg0, 1) * (tmp.channelName.height + (tmp.messagePreview.margin.marginTop + tmp.messagePreview.height)), tmp.icon.wrapper.size) + 2 * tmp.container.padding.paddingVertical + 2 * tmp.layout.margin.marginVertical + 4;
};
