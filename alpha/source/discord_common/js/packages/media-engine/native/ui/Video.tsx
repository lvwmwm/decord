// Module ID: 5628
// Function ID: 5629
// Name: Video
// Dependencies: [5629, 2]

// Module 5628 (Video)
import DirectVideoDefault from "DirectVideo" /* 5629 */;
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
