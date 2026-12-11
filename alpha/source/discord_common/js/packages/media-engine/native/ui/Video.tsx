// Module ID: 5478
// Function ID: 5479
// Name: Video
// Dependencies: [5479, 2]

// Module 5478 (Video)
import DirectVideoDefault from "DirectVideo" /* 5479 */;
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
