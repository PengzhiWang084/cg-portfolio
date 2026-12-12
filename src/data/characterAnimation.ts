export const animationClips = [
  {
    id: 'locomotion', title: 'Root Motion Locomotion', duration: '0:27',
    video: 'root-motion-locomotion.mp4', poster: 'root-motion-locomotion.jpg',
    description: 'Scene-level movement with root motion, using different walk/run blend proportions as movement speed and joystick input vary. The character moves and turns through the test environment; the recording shows the resulting motion without an input or blend-weight overlay.',
    moments: ['Root motion movement', 'Walk / run blending', 'Movement & turning'],
  },
  {
    id: 'ik-reaching', title: 'IK Reaching', duration: '0:19',
    video: 'ik-reaching.mp4', poster: 'ik-reaching.jpg',
    description: 'The same ball is repositioned around the character, including higher and lower targets. Repeated reaches show the arm pose adapting to the target position within the interaction animation.',
    moments: ['One target, different positions', 'Height-dependent reaching', 'Animation & IK integration'],
  },
  {
    id: 'blend-tree', title: 'Inside the Blend Tree', duration: '0:23',
    video: 'blend-tree.mp4', poster: 'blend-tree.jpg',
    description: 'A Unity 2D Freeform Directional Blend Tree uses velx and vely parameters to blend locomotion clips. Moving the preview point changes the active motion contributions and the character preview, showing the configuration behind the movement study.',
    moments: ['2D Freeform Directional', 'velx / vely parameters', 'Interactive animation preview'],
  },
];
