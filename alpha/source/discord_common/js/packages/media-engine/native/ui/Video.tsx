// Module ID: 5556
// Function ID: 5557
// Name: Video
// Dependencies: [5557, 2]

// Module 5556 (Video)
import DirectVideoDefault from "DirectVideo" /* 5557 */;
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
