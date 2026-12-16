// Module ID: 18806
// Function ID: 18807
// Name: useSubtitleStyles
// Dependencies: [5310, 2]

// Module 18806 (useSubtitleStyles)
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

const styles = createStyles.createStyles({ subtitleRow: { flexDirection: "row", alignItems: "center" }, subtitleText: { flexShrink: 1 }, channelIcon: { marginRight: 2 }, unreadChannelIcon: { marginLeft: 2, marginRight: 2 } });
const result = size.fileFinishedImporting("modules/home_drawer/native/subtitles/useSubtitleStyles.tsx");

export const useSubtitleStyles = styles;
