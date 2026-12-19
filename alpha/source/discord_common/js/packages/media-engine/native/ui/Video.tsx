// Module ID: 5528
// Function ID: 5529
// Name: Video
// Dependencies: [5529, 2]

// Module 5528 (Video)
import DirectVideoDefault from "DirectVideo" /* 5529 */;
import size from "module_2" /* 2 */;

class Video {
  constructor(arg0) {
    return DirectVideoDefault(arg0, Video.onContainerResized);
  }
}
Video.onContainerResized = () => {

};
const result = size.fileFinishedImporting("../discord_common/js/packages/media-engine/native/ui/Video.tsx");

export default Video;
