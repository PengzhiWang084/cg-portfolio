export type Capture = { image: string; title: string; caption: string; alt: string };
export type Study = {
  slug: string; title: string; shortTitle: string; category: string; subtitle: string;
  summary: string; image: string; alt: string; tags: string[]; focus: string;
  problem: string; contributions: { title: string; body: string }[];
  captures: Capture[]; takeaway: string; credit: string;
};

export const studies: Study[] = [
  {
    slug: 'ray-tracing', title: 'Tracing light. Building an image.', shortTitle: 'Ray Tracing',
    category: 'Rendering', subtitle: 'A ray tracer, from visibility to sampled effects.',
    summary: 'Camera rays, geometric intersections and recursive reflections come together in a renderer with depth of field, soft shadows and motion blur.',
    image: 'ray-mirrors.png', alt: 'Rendered reflective sphere and colored objects in front of a mirror, with their reflections visible.',
    tags: ['Ray tracing', 'BVH', 'Sampling'], focus: 'Rendering algorithms',
    problem: 'Turn a scene description into an image by following rays through geometry. Extend a basic visibility renderer with lighting, acceleration and camera effects while keeping intersections and coordinate transforms consistent.',
    contributions: [
      { title: 'Visibility & intersection', body: 'Implemented camera-ray generation, ray intersections with axis-aligned boxes, triangles and spheres, closest-hit selection, and a normal-visualization renderer for debugging.' },
      { title: 'Shading & reflection', body: 'Implemented Lambertian diffuse shading, shadow-ray visibility, Blinn–Phong highlights and bounded recursive reflections. Perturbed reflection directions produce glossy surfaces.' },
      { title: 'Geometry & acceleration', body: 'Implemented transformed surface intersections, inverse-transpose normal transforms, and construction and traversal of a bounding volume hierarchy for mesh scenes.' },
      { title: 'Distribution ray tracing', body: 'Combined per-pixel sampling with pixel jitter, disk sampling and ray time to produce anti-aliasing, depth of field, soft shadows and motion blur.' },
    ],
    captures: [
      { image: 'ray-mirrors.png', title: 'Recursive reflections', caption: 'A mirror and reflective surfaces make secondary-ray visibility easy to inspect.', alt: 'Colored objects, a reflective sphere and a mirror showing reflected geometry.' },
      { image: 'ray-gloss.png', title: 'From sharp to glossy', caption: 'A row of reflective spheres demonstrates increasingly blurred reflections beside a faceted bunny.', alt: 'Magenta bunny next to reflective spheres with different reflection sharpness.' },
      { image: 'ray-focus-near.png', title: 'Depth of field · near focus', caption: 'The foreground spheres remain sharp while distant geometry falls out of focus.', alt: 'Two rows of green spheres with sharp foreground and blurred distance.' },
      { image: 'ray-focus-far.png', title: 'Depth of field · distant focus', caption: 'A second camera setup shifts the sharp region farther along the rows.', alt: 'Rows of green spheres with blurred foreground and sharper middle distance.' },
      { image: 'ray-motion.png', title: 'Sampling motion', caption: 'Time-dependent intersections spread moving geometry across the exposure.', alt: 'Red spheres and green triangles showing different directions of motion blur.' },
      { image: 'ray-effects.png', title: 'Effects in combination', caption: 'Selective focus and soft shadows share the same multi-sample rendering pipeline.', alt: 'Colored spheres on a white floor with varying focus and soft shadows.' },
      { image: 'ray-bvh.png', title: 'Instanced mesh scene', caption: 'Repeated bunny meshes exercise transformed geometry and BVH-backed intersections.', alt: 'Multiple white bunny meshes arranged in a row on a gray floor.' },
    ],
    takeaway: 'The key connection is that several photographic effects become variations of the same idea: sample a distribution, trace the resulting rays, and average their contributions.',
    credit: 'Implemented the assignment algorithms in Part1, Part2 and Part3 within the supplied Java / Processing framework. Scene parsing, the interactive camera controls, reference rasterizer and supplied scene assets belong to the course framework. The renderer combines Whitted-style recursive reflections with distribution ray-tracing effects.',
  },
  {
    slug: 'implicit-surfaces', title: 'Shapes defined by fields.', shortTitle: 'Implicit Surfaces',
    category: 'Procedural modeling', subtitle: 'Compose, blend and deform geometry through scalar fields.',
    summary: 'Implicit primitives become linked forms, smooth blends and twisted shapes through field composition and coordinate-space deformation.',
    image: 'implicit-rings.png', alt: 'Three smooth white torus forms arranged as a connected chain on a violet background.',
    tags: ['Scalar fields', 'Deformation', 'CSG'], focus: 'Procedural geometry',
    problem: 'Describe a surface through a function rather than manually placing its vertices. Combine primitives into richer forms and calculate the surface information needed for smooth shading and blended colors.',
    contributions: [
      { title: 'Primitives & blending', body: 'Implemented a compact-support falloff function, line-segment and torus fields, and compositions of primitives using translated, rotated and scaled input coordinates.' },
      { title: 'Deformation & morphing', body: 'Implemented twist and taper deformations, their combination, and an alpha-controlled morph between a sphere and three perpendicular line segments.' },
      { title: 'Constructive geometry', body: 'Implemented field intersection and difference operations, including a sphere pierced by a line-segment primitive.' },
      { title: 'Normals & color', body: 'Estimated vertex normals with central differences of the scalar field and blended vertex colors using each sphere’s field contribution as a weight.' },
    ],
    captures: [
      { image: 'implicit-rings.png', title: 'Composed torus fields', caption: 'Translation, rotation and field composition arrange three torus forms into a chain.', alt: 'Three white ring forms joined in a diagonal chain.' },
      { image: 'implicit-blend.png', title: 'Distance becomes connection', caption: 'Two pairs of spheres demonstrate how proximity changes the bridge between implicit surfaces.', alt: 'Two pairs of smoothly blended white spheres, each with a different connecting bridge.' },
      { image: 'implicit-line.png', title: 'Base field', caption: 'An offset line-segment field provides the starting shape for deformation.', alt: 'A straight thin white capsule.' },
      { image: 'implicit-twist.png', title: 'Twist', caption: 'A position-dependent rotation winds the offset field around its longitudinal axis.', alt: 'A white helical form produced by twisting an offset line segment.' },
      { image: 'implicit-taper.png', title: 'Taper', caption: 'A varying cross-sectional scale changes thickness along the shape.', alt: 'A white tapered line segment with a narrow and a broad end.' },
      { image: 'implicit-combined.png', title: 'Twist + taper', caption: 'Composing both coordinate deformations changes the helix along its length.', alt: 'A white twisted form whose thickness changes from end to end.' },
      { image: 'implicit-morph.png', title: 'Field morphing', caption: 'The midpoint blend combines a sphere field with three perpendicular line-segment fields.', alt: 'An organic white shape with protrusions along three axes.' },
      { image: 'implicit-csg.png', title: 'Boolean difference', caption: 'Subtracting a line-segment field cuts an opening through a sphere.', alt: 'A small white sphere with a cylindrical opening.' },
    ],
    takeaway: 'Working in field space makes modeling compositional: a change to the input coordinates can transform a whole surface, while combining field values can connect or cut shapes.',
    credit: 'Implemented the implicit modeling and vertex functions in the course framework. The sphere primitive and Marching Cubes implementation were supplied; my work defines the fields, deformations, normals and color contributions consumed by that extraction pipeline.',
  },
  {
    slug: 'mesh-processing', title: 'Topology into smoother forms.', shortTitle: 'Mesh Processing',
    category: 'Geometry processing', subtitle: 'Traverse, subdivide and smooth triangle meshes.',
    summary: 'Corner-table connectivity supports Loop and Butterfly subdivision, vertex normals, and Laplacian and Taubin smoothing on supplied triangle meshes.',
    image: 'mesh-loop.png', alt: 'A smooth bunny mesh with a visible dense triangular wireframe.',
    tags: ['Topology', 'Subdivision', 'Smoothing'], focus: 'Mesh algorithms',
    problem: 'Build the connectivity needed to traverse triangle meshes, then use local neighborhoods to refine and smooth geometry without breaking shared edges or triangle winding.',
    contributions: [
      { title: 'Mesh representation', body: 'Implemented simplified PLY loading, corner traversal and opposite-corner adjacency for the course’s corner-table representation.' },
      { title: 'Surface normals', body: 'Calculated per-vertex normals for interpolated smooth shading, keeping mesh winding and normal orientation consistent.' },
      { title: 'Subdivision', body: 'Implemented Loop and Butterfly subdivision, including neighborhood-based vertex weights and one shared new vertex per edge.' },
      { title: 'Smoothing', body: 'Implemented iterative Laplacian smoothing and the two-pass Taubin method. These methods expose the trade-off between noise removal and shape shrinkage.' },
    ],
    captures: [
      { image: 'mesh-loop.png', title: 'Loop subdivision', caption: 'The supplied bunny after two Loop subdivision iterations, with smooth shading and polygon edges visible.', alt: 'Bunny mesh after Loop subdivision with triangular edges visible.' },
      { image: 'mesh-butterfly.png', title: 'Butterfly subdivision', caption: 'The supplied bunny after two Butterfly subdivision iterations, with smooth shading enabled and polygon edges hidden.', alt: 'Smooth shaded white bunny after Butterfly subdivision, with wireframe hidden.' },
      { image: 'mesh-star.png', title: 'Refining a sharp form', caption: 'Two Butterfly subdivision iterations on the supplied star mesh reveal the refined topology.', alt: 'A pointed star mesh with visible subdivided triangles.' },
      { image: 'mesh-taubin.png', title: 'Taubin smoothing · bunny', caption: 'The supplied noisy bunny after 40 Taubin smoothing iterations, with the triangular topology visible.', alt: 'Bunny with triangular edges visible after Taubin smoothing.' },
      { image: 'mesh-torus.png', title: 'Taubin smoothing · torus', caption: 'The supplied noisy torus after 40 Taubin smoothing iterations, showing the resulting surface and connectivity.', alt: 'A ring-shaped mesh with visible triangles after Taubin smoothing.' },
    ],
    takeaway: 'Connectivity is the foundation of geometry processing. Once neighborhood traversal is reliable, the same mesh representation can support refinement, normal estimation and smoothing.',
    credit: 'Implemented mesh loading, connectivity, normals, subdivision and smoothing within the supplied Java / Processing viewer, working with closed manifold triangle meshes. The bunny and other input meshes were provided with the course. Each result is labeled with its algorithm and display settings.',
  },
];

export const asset = (name: string) => `${import.meta.env.BASE_URL}images/${name}`;
export const projectUrl = (slug: string) => `${import.meta.env.BASE_URL}projects/${slug}/`;
