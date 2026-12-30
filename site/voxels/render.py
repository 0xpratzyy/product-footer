"""blender -b -P render.py -- <out folder> <samples> <scale> <job>...
A job is view:model[:frames]. Views: peg (hangs on the board, needs frames), 
hero (needs frames), stand (on the floor), prop, leg. Pictures have a see-through ground that keeps the shadow."""
import bpy, sys, os, math
from mathutils import Vector
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import models

out, samples, scale, *jobs = sys.argv[sys.argv.index('--') + 1:]
scale = float(scale)
os.makedirs(out, exist_ok=True)


def linear(hexa):
    c = [int(hexa[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]


def fresh():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    p = bpy.context.preferences.addons['cycles'].preferences
    for kind in ('OPTIX', 'METAL', 'CUDA'):
        try:
            p.compute_device_type = kind; p.get_devices()
        except TypeError:
            continue
        for d in p.devices: d.use = d.type == kind
        if any(d.use for d in p.devices):
            s.cycles.device = 'GPU'; print('GPU', kind); break
    s.render.use_persistent_data = True
    s.cycles.samples = int(samples); s.cycles.use_denoising = True
    s.render.film_transparent = True
    s.view_settings.view_transform = 'Standard'
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (.93, .95, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .62
    return s


def plastic():
    m = bpy.data.materials.new('plastic'); m.use_nodes = True
    n, b = m.node_tree, m.node_tree.nodes['Principled BSDF']
    i = n.nodes.new('ShaderNodeObjectInfo'); n.links.new(i.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .42
    return m


def cube(mat):
    bpy.ops.mesh.primitive_cube_add(size=.985)
    o = bpy.context.object
    k = o.modifiers.new('b', 'BEVEL'); k.width = .07; k.segments = 2
    bpy.ops.object.modifier_apply(modifier='b')
    o.data.materials.append(mat)
    me = o.data; bpy.data.objects.remove(o)
    return me


def place(v, me, at=(0, 0, 0), yaw=0, parent=None):
    """only voxels you can see get a cube"""
    e = bpy.data.objects.new('model', None); bpy.context.collection.objects.link(e)
    xs = [k[0] for k in v]; mid = (min(xs) + max(xs)) / 2
    for (x, y, z), c in v.items():
        if all((x + a, y + b, z + d) in v for a, b, d in ((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1))):
            continue
        o = bpy.data.objects.new('v', me); o.location = (x - mid, y, z + .5); o.color = linear(c); o.parent = e
        bpy.context.collection.objects.link(o)
    e.location = at; e.rotation_euler[2] = math.radians(yaw)
    return e


def light(at, energy, size, colour=(1, 1, 1)):
    d = bpy.data.lights.new('l', 'AREA'); d.energy = energy; d.size = size; d.color = colour
    o = bpy.data.objects.new('l', d); o.location = at
    o.rotation_euler = (Vector((0, 0, 6)) - Vector(at)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)


def camera(s, target, dist, az, el, lens=85):
    d = bpy.data.cameras.new('c'); d.lens = lens; d.clip_end = 2000
    o = bpy.data.objects.new('c', d); a, e = math.radians(az), math.radians(el)
    o.location = Vector(target) + dist * Vector((math.cos(e) * math.cos(a), math.cos(e) * math.sin(a), math.sin(e)))
    o.rotation_euler = (Vector(target) - o.location).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.collection.objects.link(o); s.camera = o


def studio():
    light((-46, -60, 74), 46000, 30)
    light((60, -40, 30), 14000, 50, (.9, .94, 1))
    light((10, 60, 50), 20000, 40)


def catcher(at=(0, 0, 0), turn=(0, 0, 0)):
    bpy.ops.mesh.primitive_plane_add(size=600, location=at, rotation=turn); bpy.context.object.is_shadow_catcher = True


def shoot(s, name, w, h):
    s.render.resolution_x, s.render.resolution_y = int(w * scale), int(h * scale)
    s.render.filepath = os.path.join(out, name + '.png'); bpy.ops.render.render(write_still=True)


def run(view, name, frames=0):
    """frames: the thing turns from side to side, one picture for each step"""
    s = fresh(); me = cube(plastic()); v = models.ALL[name]()
    turn = lambda a, b: [a + (b - a) * i / (frames - 1) for i in range(frames)]
    if view == 'peg':  # in front of the board, resting on two pegs
        shoe = place(v, me)
        for x in (-7, 7):
            place({(0, y, z): '#fbfaf5' for y in range(-7, 18) for z in (-2, -1)}, me, at=(x, 0, 0))
        light((-52, -84, 78), 62000, 22); light((60, -70, 10), 14000, 50, (.92, .95, 1))
        catcher((0, 18, 0), (math.radians(90), 0, 0)); camera(s, (0, 0, 9), 142, -90, 12, 100)
        for i, yaw in enumerate(turn(-60, 20)):
            shoe.rotation_euler[2] = math.radians(yaw); shoot(s, f'peg-{name}-{i:02d}', 600, 480)
    elif view == 'hero':  # one pair, far shoe turned a little
        g = bpy.data.objects.new('pair', None); bpy.context.collection.objects.link(g)
        for at, yaw in (((-7, 13, 0), 16), ((6, -8, 0), -26)):
            place(v, me, at=at, yaw=yaw).parent = g
        studio(); catcher(); camera(s, (0, 0, 8.5), 138, -84, 15)
        for i, yaw in enumerate(turn(-44, 28)):
            g.rotation_euler[2] = math.radians(yaw); shoot(s, f'hero-{name}-{i:02d}', 1200, 720)
    elif view == 'stand':
        place(v, me, yaw=-24); studio(); catcher(); camera(s, (0, 0, 7), 112, -90, 20); shoot(s, 'stand-' + name, 960, 720)
    elif view == 'prop':
        tall = name == 'cactus'
        place(v, me, yaw=-30); studio(); catcher(); camera(s, (0, 0, 21 if tall else 6), 175 if tall else 130, -90, 14); shoot(s, 'prop-' + name, 700, 1000 if tall else 600)
    elif view == 'leg':
        place(v, me, yaw=-14); studio(); catcher(); camera(s, (0, 0, 20), 172, -90, 9); shoot(s, 'leg-' + name, 560, 760)


for job in jobs:
    view, name, *n = job.split(':')
    run(view, name, int(n[0]) if n else 0)
