import bpy,sys,math,random
from mathutils import noise,Vector,Matrix
TEX='tex/package/example/'  # from the npm package three-globe
S=int(sys.argv[2]) if len(sys.argv)>2 else 40
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=S;s.cycles.use_denoising=True;s.cycles.max_bounces=8
    s.view_settings.view_transform='Standard';
    try: s.view_settings.look='None'
    except Exception: pass
    s.render.film_transparent=True;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.75,.85,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.42
    return s
def light(loc,e,size=3,col=(1,1,1)):
    d=bpy.data.lights.new('l','AREA');d.energy=e;d.size=size;d.color=col;o=bpy.data.objects.new('l',d);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector((0,0,.6))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
def studio(k=1): light((-4,-5,7),560*k,3,(1,.96,.9));light((5,-3,3),110*k,4,(.8,.9,1));light((2,6,5),380*k,3)
def cam(loc,tgt,lens=60,res=(640,640)):
    c=bpy.data.cameras.new('c');c.lens=lens;o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();s=bpy.context.scene;s.camera=o;s.render.resolution_x,s.render.resolution_y=res
def mat(col,rough=.5,metal=0,trans=0,emit=0,coat=0,ramp=None,scale=4,bump=0,coord='Object'):
    m=bpy.data.materials.new('m');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=n['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Transmission Weight'].default_value=trans;b.inputs['Coat Weight'].default_value=coat
    if emit: b.inputs['Emission Color'].default_value=(*col,1);b.inputs['Emission Strength'].default_value=emit
    if ramp or bump:
        tc=n.new('ShaderNodeTexCoord');no=n.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=scale;no.inputs['Detail'].default_value=10;no.inputs['Roughness'].default_value=.65;l.new(tc.outputs[coord],no.inputs['Vector'])
        if ramp:
            r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.32;r.color_ramp.elements[1].position=.68;r.color_ramp.elements[0].color=(*ramp[0],1);r.color_ramp.elements[1].color=(*ramp[1],1);l.new(no.outputs['Fac'] if 'Fac' in no.outputs else no.outputs[0],r.inputs[0]);l.new(r.outputs[0],b.inputs['Base Color'])
        if bump:
            bp=n.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.06;l.new(no.outputs[0],bp.inputs['Height']);l.new(bp.outputs[0],b.inputs['Normal'])
    return m
def fin(o,m,smooth=True):
    if m: o.data.materials.append(m)
    if smooth and o.type=='MESH':
        for p in o.data.polygons:p.use_smooth=True
    return o
def bevel(o,w=.04,seg=4): 
    b=o.modifiers.new('b','BEVEL');b.width=w;b.segments=seg;b.limit_method='ANGLE';return o
def ball(loc,r,m,sc=(1,1,1),seg=64): bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,radius=r,location=loc);o=bpy.context.object;o.scale=sc;return fin(o,m)
def cyl(loc,r,h,m,rot=(0,0,0),r2=None,bv=.02,v=64):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(vertices=v,radius=r,depth=h,location=loc,rotation=rot)
    else: bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r2,depth=h,location=loc,rotation=rot)
    o=bpy.context.object;fin(o,m)
    if bv: bevel(o,bv,3)
    for p in o.data.polygons:p.use_smooth=len(p.vertices)<=4
    return o
def box(loc,s,m,rot=(0,0,0),bv=.04): bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot);o=bpy.context.object;o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);fin(o,m,False);return bevel(o,bv) if bv else o
def rod(a,b,r,m): a,b=Vector(a),Vector(b);o=cyl((a+b)/2,r,(b-a).length,m,bv=0,v=24);o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler();return o
def mesh(v,f,m,smooth=True): me=bpy.data.meshes.new('x');me.from_pydata(v,[],f);me.update();o=bpy.data.objects.new('x',me);bpy.context.collection.objects.link(o);return fin(o,m,smooth)
def rock(loc,r,m,seed=1,rough=.32,sc=(1,1,.8),cut=None,sub=6):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub,radius=1,location=(0,0,0));o=bpy.context.object
    dirs=[Vector((random.Random(seed*31+i).uniform(-1,1),random.Random(seed*57+i).uniform(-1,1),random.Random(seed*91+i).uniform(-.8,1))).normalized() for i in range(16)]
    for v in o.data.vertices:
        p=v.co.normalized();d=1.0
        for q in dirs:
            t=p.dot(q)
            if t>.01: d=min(d,.80/t)
        d+=noise.fractal(p*2.4+Vector((seed*3.1,0,0)),.8,2.1,6)*rough*.22
        v.co=p*d
        if cut: v.co=cut(v.co)
    o.scale=[r*a for a in sc];o.location=loc;return fin(o,m)
def cloud(cx,cz,s,m,cy=0,seed=3,n=26):
    mb=bpy.data.metaballs.new('mb');mb.resolution=.07;mb.render_resolution=.05;o=bpy.data.objects.new('mb',mb);bpy.context.collection.objects.link(o);R=random.Random(seed)
    for i in range(n):
        a=R.uniform(-1,1);e=mb.elements.new();h=(1-a*a)
        e.co=(cx+a*1.25*s,cy+R.uniform(-.4,.4)*s,cz+R.uniform(0,.75)*h*s);e.radius=s*R.uniform(.42,.72)*(0.6+.5*h)
    mb.materials.append(m);bpy.context.view_layer.update();bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.convert(target='MESH');o=bpy.context.object
    for v in o.data.vertices:
        nrm=v.normal;v.co+=nrm*(noise.fractal(v.co*2.6/s,.9,2,4)*.10*s)
        if v.co.z<cz-.28*s:v.co.z=cz-.28*s+(v.co.z-cz+.28*s)*.25
    for p in o.data.polygons:p.use_smooth=True
    return o
def bolt(x,z,s,y=-.75):
    P=[(0,0),(.34,0),(.16,-.46),(.42,-.46),(-.16,-1.3),(.02,-.68),(-.24,-.68)];n=len(P);t=.09
    v=[(x+a*s,y-t,z+b*s) for a,b in P]+[(x+a*s,y+t,z+b*s) for a,b in P]
    f=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    return bevel(mesh(v,f,mat((1,.5,.0),.3,emit=.75,coat=.5),False),.025)
def drops(xs,z0,m,y=-.4,seed=5,r=.055,span=1.0):
    R=random.Random(seed)
    for x in xs: ball((x,y+R.uniform(-.3,.3),z0-R.uniform(0,span)),r,m,(1,1,1.9),24)
def terrain(nx,ny,w,d,fn,m,cx=0,cy=0):
    v=[(cx+(i/nx-.5)*w,cy+(j/ny-.5)*d,0) for j in range(ny+1) for i in range(nx+1)];v=[(x,y,fn(x,y)) for x,y,_ in v]
    return mesh(v,[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)],m)
def sky(top=(.18,.42,.85),bot=(.75,.88,1),st=1.0):
    s=bpy.context.scene;s.render.film_transparent=False;w=s.world.node_tree;n,l=w.nodes,w.links;tc=n.new('ShaderNodeTexCoord');sx=n.new('ShaderNodeSeparateXYZ');r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].color=(*bot,1);r.color_ramp.elements[1].color=(*top,1);r.color_ramp.elements[1].position=.45
    l.new(tc.outputs['Generated'],sx.inputs[0]);l.new(sx.outputs[2],r.inputs[0]);l.new(r.outputs[0],n['Background'].inputs[0]);n['Background'].inputs[1].default_value=st
    d=bpy.data.lights.new('sun','SUN');d.energy=2.6;d.angle=.05;d.color=(1,.93,.82);o=bpy.data.objects.new('sun',d);bpy.context.collection.objects.link(o);o.rotation_euler=(.75,-.45,.2)
W=(800,450)
GR=lambda:mat((.1,.35,.08),.9,ramp=((.05,.2,.03),(.22,.45,.1)),scale=9,bump=.7)
STEEL=lambda:mat((.55,.58,.62),.22,1)
def heightcol(m,stops,z0,z1):
    n,l=m.node_tree.nodes,m.node_tree.links;g=n.new('ShaderNodeNewGeometry');s=n.new('ShaderNodeSeparateXYZ');no=n.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=5;a=n.new('ShaderNodeMath');a.operation='MULTIPLY_ADD';a.inputs[1].default_value=.35*(z1-z0);mr=n.new('ShaderNodeMapRange');mr.inputs[1].default_value=z0+.17*(z1-z0);mr.inputs[2].default_value=z1+.17*(z1-z0);r=n.new('ShaderNodeValToRGB')
    l.new(g.outputs['Position'],s.inputs[0]);l.new(no.outputs[0],a.inputs[0]);l.new(s.outputs[2],a.inputs[2]);l.new(a.outputs[0],mr.inputs[0]);l.new(mr.outputs[0],r.inputs[0])
    e=r.color_ramp.elements
    while len(e)<len(stops):e.new(.5)
    for q,(p,c) in zip(e,stops):q.position=p;q.color=(*c,1)
    l.new(r.outputs[0],n['Principled BSDF'].inputs['Base Color']);return m
def sprout(x,y,z,s=1):
    st=mat((.1,.32,.05),.5);le=mat((.13,.5,.07),.4,coat=.3)
    rod((x,y,z),(x+.03*s,y,z+.55*s),.028*s,st)
    for a in(-1,1):
        o=ball((x+.03*s+a*.21*s,y,z+.62*s),.22*s,le,(1,.55,.16),32);o.rotation_euler=(0,-a*.5,0)
# ---------- units ----------
def u1():
    studio();gl=mat((.93,.98,1),.02,trans=1);n=gl.node_tree.nodes['Principled BSDF'];n.inputs['IOR'].default_value=1.12
    wa=mat((.02,.22,.75),.12,coat=1);dk=mat((.03,.03,.04),.4)
    cyl((-.55,0,.07),.62,.14,mat((.05,.07,.1),.35,coat=.5),v=6,bv=.04);cyl((-.55,0,1.32),.40,2.4,gl,bv=.02);cyl((-.55,0,.88),.365,1.45,wa,bv=.03)
    for i in range(13):
        z=.3+i*.17;L=.55 if i%4==0 else .3;pts=[]
        for k in range(8): a=-math.pi/2-.35+k/7*L*1.7;pts.append((-.55+.41*math.cos(a),.41*math.sin(a),z))
        for a,b in zip(pts,pts[1:]):rod(a,b,.014,dk)
    st=STEEL()
    for x,y,r,h in((.62,.1,.52,.95),(1.25,-.55,.32,.52)):
        cyl((x,y,h/2),r,h,st,bv=.05);cyl((x,y,h+.09),r*.32,.2,st,bv=0);cyl((x,y,h+.26),r*.55,.17,st,bv=.05)
    cam((1.2,-8,3.6),(.12,0,1.12),70)
def earth(loc=(0,0,0),r=1.5,rz=0.0):
    m=mat((1,1,1),.55);n,l=m.node_tree.nodes,m.node_tree.links;b=n['Principled BSDF'];i=n.new('ShaderNodeTexImage');i.image=bpy.data.images.load(TEX+'img/earth-blue-marble.jpg');g=n.new('ShaderNodeHueSaturation');g.inputs['Saturation'].default_value=1.35;g.inputs['Value'].default_value=1.7;l.new(i.outputs[0],g.inputs['Color']);l.new(g.outputs[0],b.inputs['Base Color'])
    w=n.new('ShaderNodeTexImage');w.image=bpy.data.images.load(TEX+'img/earth-water.png');w.image.colorspace_settings.name='Non-Color';mr=n.new('ShaderNodeMapRange');mr.inputs[3].default_value=.75;mr.inputs[4].default_value=.28;l.new(w.outputs[0],mr.inputs[0]);l.new(mr.outputs[0],b.inputs['Roughness'])
    t=n.new('ShaderNodeTexImage');t.image=bpy.data.images.load(TEX+'img/earth-topology.png');t.image.colorspace_settings.name='Non-Color';bp=n.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.8;bp.inputs['Distance'].default_value=.05;l.new(t.outputs[0],bp.inputs['Height']);l.new(bp.outputs[0],b.inputs['Normal'])
    o=ball(loc,r,m,seg=128);o.rotation_euler=(.35,0,rz)
    c=mat((1,1,1),.9);n,l=c.node_tree.nodes,c.node_tree.links;ci=n.new('ShaderNodeTexImage');ci.image=bpy.data.images.load(TEX+'clouds/clouds.png');mu=n.new('ShaderNodeMath');mu.operation='MULTIPLY';mu.inputs[1].default_value=.75;l.new(ci.outputs['Alpha'],mu.inputs[0]);l.new(mu.outputs[0],n['Principled BSDF'].inputs['Alpha'])
    k=ball(loc,r*1.012,c,seg=128);k.rotation_euler=(.35,0,rz)
def u2(): studio(1.15);earth(rz=math.radians(-3));cam((0,-9,.9),(0,0,0),75)
def u3():
    studio(1.1);cloud(0,1.35,1.0,mat((.86,.9,.95),.95),seed=4);cloud(-.35,1.05,.8,mat((.42,.47,.55),.95),cy=.35,seed=9)
    bolt(.12,.98,1.05);drops([-1.0,-.72,-.45,-.2,.65,.9,1.12,-.85,.78],.75,mat((.12,.5,1),.05,coat=1,emit=.15),span=1.1,r=.085);cam((0,-8.6,1.9),(0,0,.92),75)
def slab(x0,x1,z,tilt,seed):
    lay=[((.10,.36,.06),.16,((.05,.22,.03),(.2,.46,.09))),((.36,.2,.1),.34,((.26,.13,.06),(.5,.31,.16))),((.45,.43,.42),.36,((.26,.25,.26),(.58,.55,.52))),((.2,.12,.1),.34,((.12,.07,.06),(.32,.18,.13)))]
    for i,(c,h,r) in enumerate(lay):
        n=26;v=[];cx=(x0+x1)/2
        o=box((cx,0,z-h/2),(x1-x0,1.9,h),mat(c,.9,ramp=r,scale=7,bump=1),bv=0)
        bpy.context.view_layer.objects.active=o;sm=o.modifiers.new('s','SUBSURF');sm.subdivision_type='SIMPLE';sm.levels=5;sm.render_levels=5;bpy.ops.object.modifier_apply(modifier='s')
        for q in o.data.vertices:
            p=o.location+q.co;q.co.x+=noise.fractal(p*3+Vector((seed,0,0)),.8,2,4)*.07;q.co.y+=noise.fractal(p*3+Vector((0,seed,5)),.8,2,4)*.05;q.co.z+=noise.fractal(Vector((p.x*2,p.y*2,round(p.z,2)*3+seed)),.8,2,3)*.045
        o.rotation_euler=(0,tilt,0);z-=h
        for p in o.data.polygons:p.use_smooth=True
def u4():
    studio(1.1);slab(-1.62,-.2,1.42,0,1);slab(.2,1.62,1.42,0,7)
    la=mat((1,.22,.01),.5,emit=1.35);n,l=la.node_tree.nodes,la.node_tree.links;no=n.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=5;no.inputs['Detail'].default_value=6;r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.4;r.color_ramp.elements[0].color=(.7,.02,0,1);r.color_ramp.elements[1].position=.62;r.color_ramp.elements[1].color=(1,.42,.02,1);l.new(no.outputs[0],r.inputs[0]);l.new(r.outputs[0],n['Principled BSDF'].inputs['Emission Color'])
    o=box((0,0,.62),(.52,1.8,1.15),la,bv=.05);box((0,0,.06),(3.3,1.88,.3),la,bv=.06)
    for x in(-1.2,-.75,1.0,1.35):
        for y in(-.5,.35):
            h=.4+.12*math.sin(x*9+y);cyl((x,y,1.42+.05),.035,.2,mat((.2,.1,.04),.9),bv=0,v=12)
            for k in range(3):cyl((x,y,1.6+k*.13),.19-.045*k,.26,mat((.03,.17,.05),.9,bump=.5),r2=0,bv=0,v=20)
    cam((2.9,-7.4,4.3),(0,0,.78),68)
GN=lambda:mat((.5,.5,.5),.85,ramp=((.17,.18,.2),(.62,.62,.62)),scale=6,bump=1)
def boulder():
    def side(s):
        def f(c):
            e=.12+.16*max(0,c.z+.35)+.05*math.sin(c.z*9)+.03*math.sin(c.z*23+c.y*5)
            c=c.copy()
            if s*c.x<e:c.x=s*e
            return c
        return f
    g=GN()
    rock((0,0,.95),1.35,g,3,.4,(1.05,.85,.9),side(1));rock((-.03,0,.95),1.35,g,3,.4,(1.05,.85,.9),side(-1))
    for i,(x,y,r) in enumerate([(-1.35,-.95,.2),(-.95,-1.2,.13),(1.3,-1.0,.24),(.8,-1.25,.12),(.35,-1.3,.17),(1.65,-.6,.12)]):rock((x,y,r*.55),r,g,20+i,.4,sub=4)
def u5(): 
    studio(1.15);boulder();ice=mat((.62,.87,1),.12,coat=1,emit=.12)
    rock((-.02,.1,1.05),1.0,ice,41,.35,(.30,.75,1.02),lambda c:Vector((c.x*(.55+.45*(c.z+1)),c.y,c.z)));sm=1
    cam((1.3,-8,3.4),(.05,0,.85),70)
def u6():
    studio(1.05);sh=mat((.6,.42,.25),.55,ramp=((.24,.11,.04),(.82,.6,.34)),scale=2.2,bump=.7,coat=.25);N=560;K=28;v=[];f=[];b=.150;T=5.6*math.pi
    for i in range(N+1):
        t=i/N*T;R=.092*math.exp(b*t);w=R*.475*(1+.09*math.sin(t*15));C=Vector((R*math.cos(t),0,R*math.sin(t)));e=Vector((math.cos(t),0,math.sin(t)));y=Vector((0,1,0))
        for k in range(K):a=2*math.pi*k/K;v.append(tuple(C+e*math.cos(a)*w+y*math.sin(a)*w*.92))
    for i in range(N):
        for k in range(K):f.append((i*K+k,i*K+(k+1)%K,(i+1)*K+(k+1)%K,(i+1)*K+k))
    f.append(tuple(range(N*K,N*K+K)))
    mesh(v,f,sh);cam((.9,-10,1.2),(.1,0,0),66)
def moonm(): return mat((.5,.5,.5),.95,ramp=((.16,.16,.17),(.62,.61,.59)),scale=1.5,bump=.35)
def u7():
    light((-7,-3,4.5),1500,.8,(1,.97,.92));light((5,-5,0),45,4,(.5,.6,1))
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=7,radius=1.5);o=bpy.context.object;R=random.Random(12);C=[]
    for i in range(170):
        d=Vector((R.gauss(0,1),R.gauss(0,1),R.gauss(0,1))).normalized();C.append((d,min(.40,.045/(R.random()+.04)**.8)))
    for q in o.data.vertices:
        p=q.co.normalized();h=noise.fractal(p*3,.9,2,6)*.008
        for d,r in C:
            t=(p-d).length/r
            if t<1.5:
                if t<1:h+=max(-.75,(t*t-1)*1.6)*r*.20+r*.06
                else:h+=r*.06*((1.5-t)/.5)**2
        q.co=p*1.5*(1+h)
    fin(o,moonm());earth((1.55,1.6,1.35),.42,0);cam((0,-9,.5),(.08,0,.1),75)
def turb(x,y,h,s,m,a0=0):
    z=.35;cyl((x,y,z+h/2),.075*s,h,m,r2=.045*s,bv=0);box((x,y+.02,z+h),(.15*s,.36*s,.15*s),m,bv=.05*s);hub=(x,y-.24*s,z+h);ball(hub,.1*s,m,(1,1.3,1),32)
    for k in range(3):
        a=a0+k*2*math.pi/3;V=[];n=14
        for i in range(n+1):
            u=i/n;L=.05+u*1.12*s;w=(.055+.10*math.sin(min(1,u*3)*math.pi/2)*(1-u)**.7)*s;tw=.5*(1-u)
            for sx,sy in((-.35,-.012),(.65,-.012),(.65,.012),(-.35,.012)):
                px=sx*w;V.append((px*math.cos(tw),px*math.sin(tw)+sy,L))
        F=[(i*4+j,i*4+(j+1)%4,(i+1)*4+(j+1)%4,(i+1)*4+j) for i in range(n) for j in range(4)];o=mesh(V,F,m);o.location=hub;o.rotation_euler=(0,a,0)
def u8():
    studio(1.15);w=mat((.92,.93,.95),.3,coat=.4)
    o=ball((0,0,-.12),1.75,GR(),(1,.8,.3));turb(-.55,.25,1.95,1,w,.35);turb(.85,.55,1.35,.72,w,.9)
    pv=mat((.01,.035,.16),.12,coat=1);al=mat((.8,.82,.85),.25,1)
    for x in(-.15,.72):
        R=Matrix.Translation((x,-.72,.62))@Matrix.Rotation(.75,4,'X')
        def put(o):o.matrix_world=R@o.matrix_world
        a=box((0,0,0),(.82,.62,.05),al,bv=.012);bpy.context.view_layer.update();put(a)
        for i in range(4):
            for j in range(3):
                b=box((-.29+i*.193,-.19+j*.19,.03),(.18,.175,.02),pv,bv=.006);bpy.context.view_layer.update();put(b)
        rod((x,-.6,.2),(x,-.66,.6),.03,al)
    cam((.8,-8.6,3.3),(.02,0,1.12),66)
# ---------- activity pictures ----------
def fronts():
    sky((.12,.2,.38),(.62,.72,.82),.75);terrain(90,60,16,12,lambda x,y:.18*noise.fractal(Vector((x*.5,y*.5,1)),.9,2,4),GR(),0,3)
    cloud(-1.1,2.45,1.25,mat((.3,.33,.4),.95),cy=1,seed=4);cloud(1.25,2.75,1.0,mat((.85,.87,.9),.95),cy=1.6,seed=8);bolt(-1.05,1.95,1.2,.2)
    drops([-2.3+i*.16 for i in range(17)]*2,1.9,mat((.55,.75,1),.1,emit=.25),y=.4,span=1.7,r=.022)
    bl=mat((.02,.16,.8),.35,coat=.6)
    for i in range(6):
        x=-2.6+i*1.05;cyl((x+.25,-1.35,.32),.30,.07,bl,v=3,rot=(0,0,-math.pi/2),bv=.02)
    rod((-3.4,-1.55,.3),(3.6,-1.55,.3),.05,bl);cam((.4,-8.6,2.6),(0,1,1.42),40,W)
def sun():
    sky();terrain(90,60,18,12,lambda x,y:.25*noise.fractal(Vector((x*.35,y*.35,4)),.9,2,4),GR(),0,3)
    ball((-1.25,3,3.05),.95,mat((1,.62,.05),.6,emit=1.6));cloud(.15,2.35,1.25,mat((.95,.96,1),.95),cy=.8,seed=4);cloud(3.0,3.2,.6,mat((.95,.96,1),.95),cy=2,seed=8);cam((0,-8,1.9),(0,1,1.95),42,W)
def mountain():
    sky()
    def f(x,y):
        d=math.hypot(x*.62,(y-1.5)*.7);r=1-abs(noise.fractal(Vector((x*.55,y*.55,2)),.9,2.1,7))*1.1;return max(-.3,3.7*math.exp(-d*d*.55)*(.5+.55*r)+.35*(x>-2.6)*min(1,(x+2.6))-.12+.12*noise.fractal(Vector((x,y,9)),.9,2,5))
    m=heightcol(mat((.3,.3,.3),.9,bump=1,scale=3),[(0,(.55,.44,.25)),(.08,(.09,.27,.05)),(.42,(.14,.25,.09)),(.58,(.27,.24,.22)),(.74,(.36,.35,.35)),(.80,(.93,.95,1))],0,3.6)
    terrain(320,220,13,9,f,m,1.2,1.5);box((0,2,-.12),(30,22,.24),mat((.02,.2,.42),.08,bump=.25,scale=9),bv=0);cloud(-2.0,2.7,.75,mat((.93,.95,1),.95),cy=.2,seed=4);cloud(-3.4,3.3,.5,mat((.93,.95,1),.95),cy=1,seed=8);cam((-.8,-9.6,3.2),(.0,1,1.75),40,W)
def island():
    sky((.1,.45,.9),(.7,.9,1));m=heightcol(mat((.7,.55,.3),.95,bump=.5,scale=12),[(0,(.72,.55,.3)),(.45,(.85,.7,.42)),(.6,(.16,.42,.08)),(1,(.1,.32,.05))],-.1,.95)
    terrain(160,120,6.5,5,lambda x,y:1.05*math.exp(-((x/2.0)**2+((y-.6)/1.5)**2))-.16+.05*noise.fractal(Vector((x*2,y*2,1)),.9,2,4),m,0,.6)
    wt=mat((.01,.38,.48),.06,bump=.3,scale=8);box((0,3,-.12),(40,28,.24),wt,bv=0);tr=mat((.32,.19,.09),.9,bump=1,scale=20);lf=mat((.06,.36,.05),.5,coat=.2)
    for bx,by,h,le in((-.35,.5,2.1,.55),(.55,.9,1.5,-.4)):
        P=[(bx+le*(t/9)**2,by,.7+h*t/9) for t in range(10)]
        for a,b in zip(P,P[1:]):rod(a,b,.085,tr)
        T=Vector(P[-1])
        for k in range(9):
            a=k*2*math.pi/9+.2;V=[];F=[];n=14;d=Vector((math.cos(a),math.sin(a),0));s=Vector((-math.sin(a),math.cos(a),0))
            for i in range(n+1):
                u=i/n;c=T+d*u*1.05+Vector((0,0,.38*math.sin(u*2.3)-.62*u*u));w=.17*math.sin(math.pi*min(1,u*.93+.07))**.7*(1 if i%2 else .6);V+=[tuple(c-s*w-Vector((0,0,w*.5))),tuple(c),tuple(c+s*w-Vector((0,0,w*.5)))]
            for i in range(n):
                for j in(0,1):F.append((i*3+j,i*3+j+1,i*3+j+4,i*3+j+3))
            mesh(V,F,lf)
        for k in range(3):ball((T.x+.1*math.cos(k*2.1),T.y+.1*math.sin(k*2.1)-.05,T.z-.1),.085,mat((.2,.1,.04),.7),seg=24)
    cloud(3.3,3.1,.55,mat((.95,.96,1),.95),cy=3,seed=8);cam((0,-7.6,1.9),(0,.6,1.35),42,W)
def cradle():
    s=bpy.context.scene;s.render.film_transparent=False;s.world.node_tree.nodes['Background'].inputs[0].default_value=(.55,.72,.85,1);s.world.node_tree.nodes['Background'].inputs[1].default_value=.8;studio(.8)
    box((0,3,-.06),(40,30,.1),mat((.32,.5,.6),.6),bv=0);st=STEEL();box((0,0,.1),(4.4,1.9,.2),mat((.05,.05,.06),.3,coat=.6),bv=.06)
    for y in(-.75,.75):
        rod((-2,y,.15),(-2,y,3.05),.05,st);rod((2,y,.15),(2,y,3.05),.05,st);rod((-2,y,3.05),(2,y,3.05),.05,st)
    M=[mat((.9,.95,1),.35,ramp=((.45,.7,.95),(1,1,1)),scale=3,coat=.6),mat((.02,.2,.7),.1,ramp=((.01,.1,.45),(.05,.42,.85)),scale=3,coat=1),mat((.4,.28,.18),.7,ramp=((.2,.12,.07),(.6,.46,.32)),scale=4,bump=1),mat((.1,.4,.08),.7,ramp=((.03,.2,.02),(.25,.6,.12)),scale=6,bump=1)]
    th=mat((.9,.9,.9),.4)
    for i in range(4):
        x=-1.05+i*.7;c=Vector((x,0,1.05))
        if i==0:a=.62;c=Vector((x-2*math.sin(a),0,3.05-2*math.cos(a)))
        ball(c,.35,M[i])
        for y in(-.75,.75):rod(c+Vector((0,0,.33)),(x,y,3.05),.009,th)
    cam((1.6,-8.2,2.5),(-.1,0,1.5),46,W)
def clip(col=(.02,.16,.45),bg=(.86,.72,.42)):
    s=bpy.context.scene;s.render.film_transparent=False;s.world.node_tree.nodes['Background'].inputs[0].default_value=(1,.95,.88,1);s.world.node_tree.nodes['Background'].inputs[1].default_value=.7;studio(.75)
    box((0,0,-.05),(20,20,.1),mat(bg,.7),bv=0);box((0,0,.06),(2.6,3.4,.1),mat(col,.45,coat=.4),bv=.05);box((0,-.1,.125),(2.25,2.95,.02),mat((.97,.97,.95),.8),bv=0);st=STEEL();box((0,1.55,.2),(1.1,.3,.14),st,bv=.05);cyl((0,1.75,.2),.16,.14,st,bv=.03)
    gr=mat((.04,.5,.14),.4);ln=mat((.55,.6,.68),.8);bx=mat((.12,.14,.18),.6)
    for i in range(5):
        y=.95-i*.5
        for a,b in(((-.92,y-.13),(-.66,y-.13)),((-.66,y-.13),(-.66,y+.13)),((-.66,y+.13),(-.92,y+.13)),((-.92,y+.13),(-.92,y-.13))):rod((*a,.14),(*b,.14),.014,bx)
        if i<3:rod((-.89,y+.0,.16),(-.80,y-.09,.16),.032,gr);rod((-.80,y-.09,.16),(-.58,y+.19,.16),.032,gr)
        box((.2,y+.06,.14),(1.45,.06,.01),ln,bv=0);box((-.02,y-.09,.14),(1.0,.06,.01),ln,bv=0)
    d=Vector((.62,.78,0)).normalized();p=Vector((1.35,-1.35,.24));q=p+d*2.0;ye=mat((1,.55,.02),.35,coat=.5)
    o=rod(p,q,.095,ye);rod(q,q+d*.12,.1,st);rod(q+d*.12,q+d*.3,.095,mat((.9,.35,.4),.7))
    for r1,r2,h,off,mm in((.095,.03,.24,.12,mat((.85,.62,.38),.7)),(.03,.002,.08,.28,mat((.03,.03,.03),.5))):
        o=cyl(p-d*off,r1,h,mm,r2=r2,bv=0,v=24);o.rotation_euler=(-d).to_track_quat('Z','Y').to_euler()
    cam((.3,-4.6,6.6),(.15,-.05,0),50,W)
def rubric(): clip((.45,.05,.07),(.42,.62,.72))
def mech():
    sky();terrain(90,60,18,12,lambda x,y:.06*noise.fractal(Vector((x*.8,y*.8,4)),.9,2,4)-.02,GR(),0,3);boulder();sprout(0,-.45,1.35,1.5)
    rt=mat((.28,.16,.08),.9,bump=.8,scale=14)
    P=[(0,-.8,2.0),(.05,-.95,1.55),(-.05,-1.05,1.1),(.06,-1.12,.65),(-.03,-1.15,.2)]
    for i,(a,b) in enumerate(zip(P,P[1:])):rod(a,b,.075-.012*i,rt)
    cam((.9,-8,2.2),(0,.4,1.35),44,W)

def warm():
    sky((.2,.45,.85),(.85,.9,.95),.95);terrain(90,60,16,12,lambda x,y:.18*noise.fractal(Vector((x*.5,y*.5,1)),.9,2,4),GR(),0,3)
    ball((2.2,3.5,3.1),.75,mat((1,.62,.05),.6,emit=1.6));cloud(-1.2,2.5,1.15,mat((.55,.58,.64),.95),cy=1,seed=4);cloud(1.2,2.9,.7,mat((.93,.95,1),.95),cy=2,seed=8)
    drops([-2.3+i*.14 for i in range(15)]*2,1.95,mat((.55,.75,1),.1,emit=.25),y=.4,span=1.6,r=.022);rd=mat((.8,.03,.03),.35,coat=.6)
    for i in range(6):cyl((-2.55+i*1.05,-1.55,.3),.27,.07,rd,rot=(0,0,0),bv=.02)
    rod((-3.6,-1.55,.32),(3.8,-1.55,.32),.05,rd);cam((.4,-8.6,2.6),(0,1,1.42),40,W)
def windward():
    mountain();o=cloud(-1.25,2.05,.85,mat((.4,.43,.5),.95),cy=-.4,seed=11);drops([-2.1+i*.12 for i in range(14)]*3,1.75,mat((.4,.65,1),.1,emit=.35),y=-.75,span=1.3,r=.026)
    cam((2.2,-9.6,3.4),(-.1,1,1.6),40,W)
def beach():
    sky((.1,.45,.9),(.75,.9,1));m=heightcol(mat((.7,.55,.3),.95,bump=.5,scale=12),[(0,(.62,.47,.26)),(.4,(.86,.72,.45)),(.75,(.88,.76,.5)),(1,(.2,.42,.1))],-.2,.9)
    terrain(160,120,16,14,lambda x,y:max(-.4,min(.9,(-x*.30+.12+.25*math.sin(y*.6))))+.04*noise.fractal(Vector((x*2,y*2,1)),.9,2,4),m,0,3);box((6,3,-.1),(14,40,.2),mat((.01,.36,.5),.06,bump=.35,scale=8),bv=0)
    ball((-2.6,6,3.7),.7,mat((1,.62,.05),.6,emit=1.6));cloud(-1.2,3.1,.8,mat((.95,.96,1),.95),cy=2,seed=4)
    wh=mat((.95,.95,.93),.6);rd=mat((.85,.06,.05),.6);px,py=-1.45,.2;rod((px,py,.4),(px+.12,py,1.75),.03,wh)
    n=16;V=[(px+.13,py,1.95)]+[(px+.13+.85*math.cos(2*math.pi*i/n),py+.85*math.sin(2*math.pi*i/n),1.58) for i in range(n)]
    for c,k in((wh,0),(rd,1)):mesh(V,[(0,1+i,1+(i+1)%n) for i in range(n) if (i//2)%2==k],c,False)
    cam((.5,-7.2,2.5),(0,1,1.35),40,W)
def bg(c,k=.8):
    s=bpy.context.scene;s.render.film_transparent=False;s.world.node_tree.nodes['Background'].inputs[0].default_value=(*c,1);s.world.node_tree.nodes['Background'].inputs[1].default_value=k
def core():
    bg((.03,.05,.12),1);studio(1.1);earth((0,0,0),1.7,math.radians(20));objs=[o for o in bpy.data.objects if o.type=='MESH']
    for r,c,e in((1.66,(.35,.2,.12),0),(1.58,(.75,.16,.02),.25),(1.0,(1,.38,.02),.6),(.5,(1,.8,.25),1.0)):objs.append(ball((0,0,0),r,mat(c,.7,emit=e,bump=.4 if e<.5 else 0,scale=6)))
    bpy.ops.mesh.primitive_cube_add(size=4,location=(2,-2,2));cu=bpy.context.object;cu.hide_render=True;cu.rotation_euler=(0,0,0)
    for o in objs[:-1]:
        b=o.modifiers.new('c','BOOLEAN');b.object=cu;b.operation='DIFFERENCE';b.solver='EXACT'
    # inner faces show each layer because every ball is solid
    cam((2.6,-8,3.0),(0,0,0),52,W)
def plates():
    bg((.55,.75,.9),.8);u4();bpy.context.scene.render.film_transparent=False;box((0,0,-.14),(40,40,.1),mat((.45,.62,.75),.8),bv=0);cam((2.9,-7.4,4.1),(0,0,.75),46,W)
def cards():
    bg((.95,.9,.8),.75);studio(.7);box((0,0,-.05),(30,30,.1),mat((.1,.42,.36),.75),bv=0)
    for i,(f,c,x,a) in enumerate((('u7',(.09,.05,.3),-1.45,.22),('u3',(.02,.15,.6),1.45,-.2),('u2',(.93,.93,.9),0,.0))):
        z=.05+.09*i;R=(0,0,a);box((x,.1-.12*(i==2),z),(1.75,2.35,.05),mat((.97,.97,.96),.6),rot=R,bv=.03)
        m=mat(c,.55);n,l=m.node_tree.nodes,m.node_tree.links;im=n.new('ShaderNodeTexImage');im.image=bpy.data.images.load('/tmp/claude-0/s/644436608147/scratchpad/b3d/crop/'+f+'.png');mx=n.new('ShaderNodeMixRGB');mx.inputs[1].default_value=(*c,1);l.new(im.outputs[0],mx.inputs[2]);l.new(im.outputs['Alpha'],mx.inputs[0]);l.new(mx.outputs[0],n['Principled BSDF'].inputs['Base Color'])
        bpy.ops.mesh.primitive_plane_add(size=1.5,location=(x-.22*math.sin(a),.1-.12*(i==2)+.25*math.cos(a),z+.03),rotation=R);bpy.context.object.data.materials.append(m)
        for k,wd in((0,1.0),(1,.65)):box((x+(.78+k*.2)*math.sin(a),.1-.12*(i==2)-(.72+k*.2)*math.cos(a),z+.03),(wd,.09,.01),mat((.15,.17,.2) if k==0 else (.6,.63,.68),.8),rot=R,bv=0)
    cam((0,-3.9,5.6),(0,-.05,0),46,W)
def clip2():clip((.02,.3,.22),(.75,.85,.62))
def clip4():clip((.55,.06,.03),(.93,.78,.62))

for n in sys.argv[1].split(','):
    reset();globals()[n]();bpy.context.scene.render.filepath=f'/tmp/claude-0/s/644436608147/scratchpad/b3d/out/{n}.png';bpy.ops.render.render(write_still=True);print('OK',n,flush=True)
