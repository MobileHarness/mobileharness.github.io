export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const asset = (name: string) => `${base}/media/${name}`;
export interface Media {
  id: string;
  title: string;
  description: string;
  kind: 'image' | 'video';
}
const image = (id: string, title: string, description: string): Media => ({
  id,
  title,
  description,
  kind: 'image',
});
const video = (id: string, title: string, description: string): Media => ({
  id,
  title,
  description,
  kind: 'video',
});
export const categories = [
  {
    slug: 'voice',
    title: 'Multimodal Interaction',
    subtitle: 'See, hear, and talk in real time.',
    description:
      'Press and hold the eyes to start a conversation. Watch captions appear as you speak and see how the Assistant responds with speech and expressions. Interruption support depends on the audio route and model.',
    cover: 'start-listening-demo',
    media: [
      video(
        'start-listening-demo',
        'Start Listening',
        'Press and hold the companion’s eyes to enable listening.',
      ),
      image(
        'everyday-voice-interaction',
        'Conversation in Context',
        'Voice interaction with captions, expressive eyes and visual pose overlays.',
      ),
    ],
  },
  {
    slug: 'robotics',
    title: 'Embodied Robotics',
    subtitle: 'Give your phone a physical body.',
    description:
      'Connect an iPhone to a supported NexArm robotic arm. See the mounted phone move during a conversation. Device commands require explicit authorization.',
    cover: 'nexarm-motion-demo',
    media: [
      video(
        'nexarm-motion-demo',
        'From Intent to Motion',
        'NexArm moves the mounted phone. Supported hardware and explicit device authorization are required.',
      ),
      video(
        'nexarm-control-demo',
        'NexArm Control',
        'A phone mounted on NexArm during an Assistant interaction.',
      ),
    ],
  },
  {
    slug: 'interaction',
    title: 'Interactive Apps',
    subtitle: 'Control apps through conversation.',
    description:
      'Ask the Assistant to take a photo, review it in the album, or browse the web. Keep the browser and Writer open side by side, then minimize both with a voice request.',
    cover: 'interactive-apps',
    media: [
      image(
        'interactive-multiwindow',
        'A Connected Workspace',
        'Browser and Writer windows displayed together.',
      ),
      image(
        'interactive-minimized-windows',
        'Control the Workspace',
        'Windows minimized after a voice request.',
      ),
      image(
        'photography-camera',
        'Camera Workspace',
        'Camera controls and recent-photo thumbnails during a photography task.',
      ),
      image(
        'photography-album',
        'Your Captured Media',
        'Browse saved photos in the app album.',
      ),
      image(
        'web-browsing',
        'Browse with the Assistant',
        'Search results displayed in the native app’s browser window.',
      ),
    ],
  },
  {
    slug: 'creation',
    title: 'Coding & Creation',
    subtitle: 'Turn ideas into code, documents, and visuals.',
    description:
      'Ask Writer to illustrate an article or turn a process into a flowchart. Reopen the workspace to refine the result. For code, Vim supports file searches, split windows and edits within the workspace.',
    cover: 'writer-drawing-demo',
    media: [
      video(
        'writer-drawing-demo',
        'Ideas Taking Shape',
        'An existing recording of content developing in the Writer preview.',
      ),
      image(
        'writer-illustrated-article',
        'Illustrated Writing',
        'A Writer-created article explaining the banker algorithm.',
      ),
      image(
        'writer-visual-flowchart',
        'Visual Explanations',
        'A generated processing flowchart reopened from saved work.',
      ),
    ],
  },
];
export const citation = `@misc{mobileharness2026,
  author = {devilyouwei},
  title = {MobileHarness: A Mobile Harness for Embodied Agents},
  year = {2026},
  howpublished = {Software project},
  url = {https://github.com/devilyouwei/MobileHarness}
}`;
