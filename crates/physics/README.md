# physics

2D and 3D rigid-body physics engine for Fero.

## Features

- **Unified 2D & 3D architecture**: `physics::d2` and `physics::d3` share core types (`BodyType`, `Material`, `CombineRule`, `CollisionGroups`, `SolverConfig`, `CollisionEvent`, `QueryFilter`, generational handles) while staying strictly additive via features.
- **Rigid bodies**: dynamic, kinematic, and static bodies with forces, torques, impulses, damping, gravity scaling, rotation locking, automatic sleeping, and continuous collision detection (CCD).
- **Shapes**:
  - 2D: `Circle`, `Box`, `Capsule`, `Segment`, `ConvexPolygon`, `Compound`, `Heightfield`.
  - 3D: `Sphere`, `Box`, `Capsule`, `ConvexHull`, `TriangleMesh`, `Compound`, `Heightfield`.
- **Collision pipeline**: dynamic BVH broadphase, analytic fast paths + SAT/clipping + GJK/EPA narrowphase, sensors (triggers), `Started` / `Persisting` / `Ended` collision events, and `PhysicsHooks` (`filter_contact`, `modify_contact` for one-way platforms/conveyor belts, and `on_contact_force` impulse feedback).
- **Solver & joints**: sequential-impulse (PGS) solver with warm-starting and position correction, plus `Distance`, `Revolute` (with limits & motor), `Fixed`, `Prismatic` (with limits & motor), `Spherical` (3D), and `Spring` joints.
- **Spatial queries & character controllers**: raycasts, shape-casts, point/AABB/shape overlap queries, and 2D/3D `CharacterController` with slope limits, automatic step-up, and ground snapping.

## Usage

```toml
[dependencies]
physics = "0.2"
```

To compile only 2D or only 3D with zero overhead for the unused dimension:

```toml
[dependencies]
physics = { version = "0.2", default-features = false, features = ["2d"] }
```

Optional features:

- `2d` *(default)*: enables `physics::d2`.
- `3d` *(default)*: enables `physics::d3`.
- `serde`: enables `serde::Serialize` and `serde::Deserialize` for world snapshots and core types.

## Quick start

```fero
use math::{Vec2, Vec3};
use physics::{d2, d3, Material};

// 2D simulation
let mut world2 = d2::World::new();
let floor = world2.add_body(d2::RigidBody::static_body().with_position(Vec2::new(0.0, -1.0)));
world2.add_collider(floor, d2::Collider::new(d2::Shape::cuboid(10.0, 1.0).unwrap())).unwrap();

let ball = world2.add_body(d2::RigidBody::dynamic().with_position(Vec2::new(0.0, 3.0)));
world2
    .add_collider(
        ball,
        d2::Collider::new(d2::Shape::circle(0.5).unwrap())
            .with_material(Material::new(0.4, 0.5, 1.0)),
    )
    .unwrap();

for _ in 0..120 {
    world2.step(1.0 / 60.0);
}

// 3D simulation
let mut world3 = d3::World::new();
let ground = world3.add_body(d3::RigidBody::static_body().with_position(Vec3::new(0.0, -1.0, 0.0)));
world3.add_collider(ground, d3::Collider::new(d3::Shape::cuboid(10.0, 1.0, 10.0).unwrap())).unwrap();

let cube = world3.add_body(d3::RigidBody::dynamic().with_position(Vec3::new(0.0, 3.0, 0.0)));
world3.add_collider(cube, d3::Collider::new(d3::Shape::cuboid(0.5, 0.5, 0.5).unwrap())).unwrap();

for _ in 0..120 {
    world3.step(1.0 / 60.0);
}
```

## License

MIT
