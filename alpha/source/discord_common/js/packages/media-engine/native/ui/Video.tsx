// Module ID: 5474
// Function ID: 5475
// Name: Video
// Dependencies: [5475, 2]

// Module 5474 (Video)
import DirectVideoDefault from "DirectVideo" /* 5475 */;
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
