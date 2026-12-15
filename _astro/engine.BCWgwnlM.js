import{a as e,i as t,n,o as r,r as i,s as a,t as o}from"./Exhibition.astro_astro_type_script_index_0_lang.CgT8-448.js";var s=[[7,.26,1.04,-.43,-.005,.06,.57],[6,.19,.86,-.37,.14,.48,.7],[5,.13,.64,-.25,.27,.12,.9],[5,.09,.465,-.16,.38,.83,.94],[4,.04,.305,.015,.47,.36,1.1],[3,.012,.177,.2,.51,1.07,1.35],[2,.002,.081,.34,.56,.29,1.55]],c=Math.PI*2,l=10;function u(e,t){let[n,r,i,a,o,l,u]=s[e],d=(t+1)*2.39996+e*1.64,f=i**.78,p=l+c*t/n+.065*Math.sin(d*1.4),m=1+.058*Math.sin(d*1.91);function h(e){let t=Math.abs(e)**2.65;return{s:e,shoulder:t,reach:i*m*(1-.34*t+.055*e),hinge:.61+.12*e+.028*Math.sin(d),wave:.066*Math.sin(e*4.2+d),fold:.095*Math.sin(3.15*e+d*.3)+.038*Math.sin(8.3*e+d)+.14*e-.1*(1-e*e),lipWave:.075*Math.sin(4.5*e+d)}}function g(e){let t=Math.sin(e*Math.PI*.53),n=.12*Math.max(0,(e-.8)/.2)**1.65,r=e*(.36+.07*Math.sin(d))+e*e*.18;return{h:e,angle:p+r,spreadAt:u*(.32+.68*t**.8)*(1-n),curlAngle:.035*Math.sin(4*e+d),rise:e**1.45,arc:Math.sin(e*Math.PI),height:a+(o-a)*Math.sin(e*Math.PI*.55),roll:.105*e**7,tilt:.038*Math.cos(3.3*d)*e}}function _(e,t,n){let{s:i,shoulder:a,reach:o,hinge:s,wave:c,fold:l,lipWave:u}=e,{h:d,spreadAt:p,curlAngle:m,arc:h,rise:g,height:_,roll:v,tilt:y}=t,b=t.angle+i*p+.17*i*i*d+m*i,x=Math.max(0,(d-s)/(1-s)),S=Math.sin(Math.PI*x)**2,C=r+(o-r)*g+f*(c*d*d*d+.061*i*h+(.073+.04*i)*S);n[0]=C*Math.cos(b),n[1]=C*Math.sin(b),n[2]=_+f*(.15*h+.29*a*d+l*d*d-v*(1-.7*i*i)+(.13+.05*i)*S+u*d*d+y)}return{side:h,growth:g,sample:_}}function d(e){let t=s.map(([t],n)=>{let r=Math.max(.52,1-n*.1);return{count:t,width:Math.round((e?35:57)*r),height:Math.round((e?30:46)*r)}}),n=t.reduce((e,{count:t,width:n,height:r})=>e+t*(n+1)*(r+1),0),r=t.reduce((e,{count:t,width:n,height:r})=>e+t*n*r*6,0),i=new Float32Array(n*l),a=new Uint32Array(r),o=0,c=0,d=new Float64Array(3),f=new Float64Array(3),p=new Float64Array(3);for(let[e,{count:n,width:r,height:s}]of t.entries())for(let t=0;t<n;t++){let n=u(e,t),m=Array.from({length:r+1},(e,t)=>{let i=t/r,a=i*2-1,o=t===r?-.001:.001;return{u:i,ds:o,side:n.side(a),next:n.side(a+o)}});for(let u=0;u<=s;u++){let h=u/s,g=u===s?-.001:.001,_=n.growth(h),v=n.growth(h+g);for(let y=0;y<=r;y++){let{u:b,ds:x,side:S,next:C}=m[y];n.sample(S,_,d),n.sample(C,_,f),n.sample(S,v,p);let w=(f[0]-d[0])/x,T=(f[1]-d[1])/x,E=(f[2]-d[2])/x,D=(p[0]-d[0])/g,O=(p[1]-d[1])/g,k=(p[2]-d[2])/g,ee=T*k-E*O,A=E*D-w*k,j=w*O-T*D,M=Math.hypot(ee,A,j)||1,N=o*l;if(i[N]=d[0],i[N+1]=d[1],i[N+2]=d[2],i[N+3]=ee/M,i[N+4]=A/M,i[N+5]=j/M,i[N+6]=b,i[N+7]=h,i[N+8]=t+e*8,i[N+9]=e/6,y<r&&u<s){let e=o+r+1;a[c++]=o,a[c++]=e,a[c++]=o+1,a[c++]=o+1,a[c++]=e,a[c++]=e+1}o++}}}return{vertices:i,indices:a}}var f=26,p=9;function m(e,t=Math.random,n=0,r=e){let i=new Float32Array((r-n)*8),a=s.flatMap(([e],t)=>Array.from({length:e},(e,n)=>({weight:Math.max(.52,1-t*.1)**2,surface:u(t,n)}))),o=a.reduce((e,{weight:t})=>e+t,0),c=0,l=a.map(({weight:t},n)=>(c+=t,n===a.length-1?e:Math.round(e*c/o))),d=new Float64Array(3),m=new Float64Array(3),h=new Float64Array(3),g=0,_=n;for(let[e,{surface:n}]of a.entries()){let a=Math.min(r,l[e]);for(;_<a;_++){let e=t(),r=t()**.55,a=t()*2-1,o=0;e<.14?(r=1-.014*t(),o=1):e<.2?(a=(a<0?-1:1)*(1-.012*t()),o=1):e<.66?(a=(Math.floor(t()*f)+.5)/f*2-1,o=.5):e<.76&&(r=(Math.floor(t()*p)+1)/10,o=.5);let s=a>0?-.001:.001,c=r>.5?-.001:.001,l=n.side(a),u=n.growth(r);n.sample(l,u,d),n.sample(n.side(a+s),u,m),n.sample(l,n.growth(r+c),h);let _=(m[0]-d[0])/s,v=(m[1]-d[1])/s,y=(m[2]-d[2])/s,b=(h[0]-d[0])/c,x=(h[1]-d[1])/c,S=(h[2]-d[2])/c,C=v*S-y*x,w=y*b-_*S,T=_*x-v*b,E=-(Math.hypot(C,w,T)||1);i[g]=d[0],i[g+1]=d[1],i[g+2]=d[2],i[g+3]=C/E,i[g+4]=w/E,i[g+5]=T/E,i[g+6]=r,i[g+7]=o,g+=8}}return i}function h(e){let t=new DataView(e),n=e=>t.getUint32(e,!0);if(n(0)!==0x46546c67||n(4)!==2||n(8)!==e.byteLength||n(16)!==0x4e4f534a)throw Error(`Invalid sculpture GLB`);let r=n(12),i=28+r;if(r>16384||n(i-4)!==5130562||i+n(i-8)!==e.byteLength)throw Error(`Invalid sculpture buffer`);let{accessors:a,bufferViews:o}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,20,r))),s=a[0].count,c=a[3].count;if(!s||s>65535||!c||c%3||c>33e4||![5122,5120,5123,5123].every((e,t)=>a[t].componentType===e&&a[t].bufferView===t&&a[t].count===(t===3?c:s)))throw Error(`Unexpected sculpture layout`);function l(t,n){let r=o[t];if(r.byteOffset<0||r.byteLength!==n||i+r.byteOffset+n>e.byteLength)throw Error(`Truncated sculpture attribute`);return i+r.byteOffset}let u=new Int16Array(e,l(0,s*8),4*s),d=new Int8Array(e,l(1,s*4),4*s),f=new Uint16Array(e,l(2,s*4),2*s),p=new Uint16Array(e,l(3,c*2),c);if(p.some(e=>e>=s))throw Error(`Invalid sculpture triangle`);let m=o[4].byteLength,h=new Blob([new Uint8Array(e,l(4,m),m)],{type:`image/webp`}),g=Math.cos(.04),_=Math.sin(.04),v=1028/1024/32767,y=new Float32Array(s*3),b=new Int8Array(s*3);for(let e=0;e<s;e++){let t=e*4,n=e*3;y[n]=(g*u[t]+_*u[t+2])*v-.53515625,y[n+1]=u[t+1]*v+.00390625,y[n+2]=(-_*u[t]+g*u[t+2])*v-.3605,b[n]=Math.round(g*d[t]+_*d[t+2]),b[n+1]=d[t+1],b[n+2]=Math.round(-_*d[t]+g*d[t+2])}return{positions:y,normals:b,uv:f,indices:p,albedo:h}}async function g(e,t){let n=await fetch(e,{signal:t});if(!n.ok)throw Error(`Sculpture unavailable`);let r=await n.arrayBuffer(),i=new Uint8Array(r)[0]===31?await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():r;t.throwIfAborted();let a=h(i),o=await createImageBitmap(a.albedo,{colorSpaceConversion:`none`,premultiplyAlpha:`none`});return t.aborted&&(o.close(),t.throwIfAborted()),{mesh:a,image:o}}function _(e,t){let{positions:n,normals:i,indices:a,uv:o}=e,s=new Float64Array(a.length/3),c=0;for(let e=0;e<a.length;e+=3){let t=a[e]*3,r=a[e+1]*3,i=a[e+2]*3,o=n[r]-n[t],l=n[r+1]-n[t+1],u=n[r+2]-n[t+2],d=n[i]-n[t],f=n[i+1]-n[t+1],p=n[i+2]-n[t+2];c+=Math.hypot(l*p-u*f,u*d-o*p,o*f-l*d),s[e/3]=c}if(!(c>0))throw Error(`Empty sculpture surface`);let l=new Float32Array(t*3),u=new Int8Array(t*3),d=new Uint16Array(t*2),f=new Uint16Array(t*2),p=r(0x59415249),m=0;for(let e=0;e<t;e++){let r=(e+p())*c/t;for(;s[m]<=r&&m+1<s.length;)m++;let h=a[m*3],g=a[m*3+1],_=a[m*3+2],v=Math.sqrt(p()),y=1-v,b=v*p(),x=v-b;for(let t=0;t<3;t++)l[e*3+t]=y*n[h*3+t]+b*n[g*3+t]+x*n[_*3+t],u[e*3+t]=Math.round(y*i[h*3+t]+b*i[g*3+t]+x*i[_*3+t]);for(let t=0;t<2;t++)d[e*2+t]=Math.round(y*o[h*2+t]+b*o[g*2+t]+x*o[_*2+t]),f[e*2+t]=p()*65536}return{positions:l,normals:u,uv:d,seeds:f,count:t}}var v=`// Shared by the textured triangles and the points that leave their surface.
uniform highp sampler2D skin;
uniform vec3 light;
uniform float lighting;
uniform float morph;

float releaseAt(vec3 pos, float grain) {
  float d = clamp(distance(pos.xy, vec2(-0.45,-0.25)) / 2.2, 0.0, 1.0);
  float ripple = sin(12.0*pos.x + sin(8.0*pos.y))*cos(10.0*pos.z - 5.0*pos.y);
  return 0.4*d + 0.2*(0.12+0.12*ripple+0.76*grain);
}

vec3 marble(vec3 pigment, vec3 position, vec3 normal) {
  vec3 n = normalize(normal);
  float incidence = max(dot(n, light), 0.0);
  float glint = pow(max(dot(n, normalize(light+vec3(0.,0.,1.))), 0.), 17.);
  // The base colour already holds the engraved light. Let the relief carry
  // the moving ice-blue reflection without bleaching the stone.
  vec3 ice = vec3(0.57,0.83,1.0);
  vec3 lit = pigment * (0.67 + 0.52*incidence) + ice * glint * (0.02 + 0.13*pigment.g);
  float cut = smoothstep(-1.0,-0.72,position.y) * (1.0-smoothstep(0.86,1.0,position.y));
  cut *= smoothstep(-1.5,-1.41,position.x);
  return mix(vec3(2.,6.,13.)/255.,mix(pigment,lit,lighting),cut);
}
`,y=`// The veil: a twisted parametric ribbon that leaves from the neck of the bust.
//   u in [0,1] runs along the ribbon, v in [-1,1] runs across it.
// The veil lines and the released particles share this surface.
// Coordinates are local to the image plane (3 x 2 units).
uniform float clock;
uniform float spread; // 0 = short veil beside the bust, 1 = crosses the whole window

vec3 ribbon(float u, float v, float t) {
  float e = spread;
  float x = mix(mix(-0.47, -2.7, e), mix(1.62, 3.0, e), u);
  float wave = sin(5.6 * u - t * 0.22) * (1.0 - 0.55 * u) * smoothstep(0.0, 0.3, u + e);
  float y = mix(-0.25, -0.6, e) + mix(1.06, 1.0, e) * u - mix(0.13, 0.27, e) * wave;
  float bell = sin(3.14159265 * u); // 0 at both ends, 1 in the middle
  // It starts behind the jaw, where the face hides it, and comes forward as it leaves.
  float z = mix(-0.55 + 0.6 * smoothstep(0.1, 0.5, u), 0.0, e) + 0.24 * sin(3.4 * u + t * 0.17) * bell;
  float width = (0.012 + 0.27 * pow(bell, 1.25) * (0.45 + 0.55 * u)) * mix(1.0, 2.2, e);
  float twist = 6.2831853 * (0.15 + 1.1 * u) + t * 0.12 + 0.6 * sin(u * 7.0 - t * 0.3);
  vec3 side = vec3(0.12 * sin(twist * 0.5), cos(twist), sin(twist));
  return vec3(x, y, z) + side * width * v;
}
`,b=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec3 position;
layout(location = 1) in vec4 tone;
layout(location = 2) in vec4 facing;
layout(location = 3) in vec2 seed;

//#ribbon
//#skin
uniform bool onMesh;

uniform mat4 viewProjection, model, roseModel;
uniform highp sampler2D rosePlaces; // xyz = point on a petal, w = position along the petal
uniform highp sampler2D roseFacing; // xyz = petal normal
uniform ivec2 roseGrid;             // texture width, number of rose points
uniform float pointSize;    // size in px of a solid point at distance 1
uniform float moteSize;     // size in px of a loose mote at distance 1
uniform float dim;          // brightness of loose particles
uniform float rose;         // 0 = veil dust, 1 = the rose
uniform float roseScatter;  // NUHRA: light leaves the petals
uniform float cameraDistance;
uniform vec2 keep;          // share of points that stays as dust, and as rose
uniform vec3 roseLight;     // light direction, local to the rose
uniform vec3 tint;
uniform vec4 frame;         // scale x, scale y, offset x, offset y of the bust on screen

out vec3 shade;
out float loose;

void main() {
  float s1 = seed.x;
  float s2 = seed.y;
  float s3 = fract(s1 * 251.7 + s2 * 17.3);
  float s4 = fract(s2 * 331.1 + s1 * 7.7);

  // Each point leaves at its own moment: from the neck outwards, with some chance.
  float d = distance(position.xy, vec2(-0.45, -0.25));
  float start = onMesh ? releaseAt(position,s2) : clamp(d/2.2,0.,1.)*0.4+s2*0.2;
  if (onMesh && morph <= start) {
    gl_Position = vec4(2.,2.,2.,1.);
    gl_PointSize = 1.;
    return;
  }
  float p = clamp((morph - start) / 0.4, 0.0, 1.0);
  p = p * p * (3.0 - 2.0 * p);

  // Fidelity to the engraving: with perspective, distant parts look smaller. Correcting
  // x and y by depth puts every point exactly over its pixel while the bust is at rest.
  vec3 base = position;
  vec2 onScreen = frame.xy * base.xy + frame.zw;
  // Asleep, every point lies exactly over its pixel of the engraving, which means undoing
  // the perspective of the camera. Awake, the figure is simply seen as it is.
  float k = mix(1.0 - (frame.y * base.z) / cameraDistance, 1.0, lighting);
  base.xy = (onScreen * k - frame.zw) / frame.xy;

  vec4 world = model * vec4(base, 1.0);
  // The fourth tone byte is the size of the point: 128/255 is a grid point.
  float solid = onMesh ? pointSize : pointSize * tone.a * (255.0 / 128.0);
  float size = solid;
  float bloom = 0.0;
  vec3 glow = tint * (0.3 + 0.7 * s2) * dim;

  if (p > 0.0) {
    // Destination: a point that travels slowly along the veil.
    float u = fract(s1 + clock * 0.008 * (0.4 + s4));
    float v = s3 * 2.0 - 1.0;
    vec3 target = ribbon(u, v, clock) + (vec3(s2, s4, s3) - 0.5) * vec3(0.03, 0.05, 0.14);
    float arc = sin(p * 3.14159265);
    vec3 swirl = vec3(
      sin(s2 * 43.0 + clock * 0.7),
      cos(s1 * 37.0 + clock * 0.6),
      sin(s4 * 31.0 + clock * 0.5)
    ) * 0.25 * arc;
    world = model * vec4(mix(base, target, p) + swirl, 1.0);

    float ends = smoothstep(0.0, 0.07, u) * smoothstep(1.0, 0.8, u);
    float alive = step(s4, mix(keep.x, keep.y, rose));
    float mote = moteSize * (0.75 + 1.9 * s1 * s1) * alive;

    if (rose > 0.0) {
      // HARMONIA: the same particles settle on the 32 petals of the rose.
      bloom = clamp((rose - s3 * 0.5) / 0.5, 0.0, 1.0);
      bloom = bloom * bloom * (3.0 - 2.0 * bloom) * p;
      uint slot = (uint(gl_VertexID) * 2654435761u >> 8) % uint(roseGrid.y);
      ivec2 cell = ivec2(int(slot) % roseGrid.x, int(slot) / roseGrid.x);
      vec4 place = texelFetch(rosePlaces, cell, 0);
      vec4 facing = texelFetch(roseFacing, cell, 0);
      vec3 normal = facing.xyz;
      vec3 drift = vec3(s2, s4, s3) - 0.5;
      vec3 petal = place.xyz;
      // NUHRA: the light leaves the petals and returns.
      petal += roseScatter * (drift * (0.55 + 0.6 * s1) + normal * 0.09 * sin(clock * 0.9 + s1 * 31.0));
      petal += normal * 0.005 * sin(clock * 0.6 + place.w * 7.0 + s2 * 6.0) * place.w;
      vec4 settled = roseModel * vec4(petal, 1.0);
      world = mix(world, settled, bloom);

      float line = facing.w; // 1 outline, 0.5 engraved thread, 0 dust
      float lit = max(dot(normal, roseLight), 0.0);
      float glance = pow(1.0 - abs(normal.z), 1.6);
      float crest = smoothstep(0.72, 1.0, place.w);
      // Petals nearer the viewer carry more light, which keeps the layers apart.
      float layer = clamp(0.78 + 0.4 * settled.z / length(roseModel[0].xyz), 0.55, 1.0);
      float sparkle = clamp(0.1 + 0.5 * lit + 0.3 * glance + 0.26 * crest + 0.34 * line, 0.0, 1.0);
      vec3 petalGlow = mix(vec3(0.22, 0.46, 0.7), vec3(0.86, 0.95, 1.0), sparkle);
      petalGlow *= (0.3 + 0.7 * sparkle + 0.4 * s1 * s1 * s1) * layer * mix(0.7, 1.0, place.w);
      glow = mix(glow, petalGlow * (1.0 - 0.35 * roseScatter), bloom);
      mote = mix(mote, moteSize * (0.85 + 0.75 * s1 * s1 + 0.45 * line) * alive, bloom);
      ends = mix(ends, 1.0, bloom);
    }
    size = mix(solid, mote * ends, p);
  }

  gl_Position = viewProjection * world;

  // A plain diffuse term over the relief normal. The engraving already carries its own
  // painted light, so this only pushes it towards the pointer.
  vec3 n = normalize(facing.xyz);
  float diffuse = max(dot(n, light), 0.0);
  vec3 lit = tone.rgb * mix(1.0, 0.5 + 1.05 * diffuse, lighting);
  if (onMesh && p < 1.0) {
    lit = marble(textureLod(skin,tone.xy,0.0).rgb,position,n);
  }
  shade = mix(lit, glow, p);

  // Points spread apart on steep surfaces, so they grow a little there.
  float steep = clamp(1.0 / max(n.z, 0.4), 1.0, 1.9);
  size = mix(size * (onMesh ? 1.0 : steep), size, p) / gl_Position.w;
  gl_PointSize = size;
  if (size < 0.6) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); // off screen
  loose = p;
}
`,x=`#version 300 es
precision highp float;
in vec3 shade;
in float loose;
out vec4 color;

void main() {
  // Solid while it forms the bust (square points leave no gaps), a soft disc of light
  // once released. The output is premultiplied: alpha 1 replaces, alpha 0 adds.
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r = dot(q, q);
  float disc = 1.0 - smoothstep(0.25, 1.0, r);
  float cover = mix(1.0, disc, smoothstep(0.02, 0.2, loose));
  if (cover < 0.02) discard;
  float solid = 1.0 - smoothstep(0.08, 0.5, loose);
  color = vec4(shade * cover, solid * cover);
}
`,S=`#version 300 es
precision highp float;
layout(location = 0) in vec2 place; // (u, v) on the ribbon; the shape is computed here

//#ribbon

uniform mat4 viewProjection, model;
uniform float strength;
out float alpha;

// How much further away the lines count for the depth test while the bust is formed, in
// clip-space depth: enough to place every one of them behind every point of the bust.
const float BEHIND = 0.16;

void main() {
  vec3 p = ribbon(place.x, place.y, clock);
  gl_Position = viewProjection * model * vec4(p, 1.0);

  // The veil leaves from behind the figure and never crosses it. While the bust is formed
  // its lines are tested as if they were further away, so the bust hides them wherever the
  // two overlap, at any turn; and the root, which lies behind the neck, is not drawn.
  float formed = 1.0 - spread;
  gl_Position.z += formed * BEHIND * gl_Position.w;
  float root = smoothstep(0.14 * formed, mix(0.05, 0.34, formed), place.x);

  float ends = root * smoothstep(1.0, 0.7, place.x);
  float shimmer = 0.55 + 0.45 * sin(place.y * 3.0 + place.x * 12.0 + clock * 0.4);
  alpha = strength * ends * shimmer;
}
`,C=`#version 300 es
precision highp float;
uniform vec3 tint;
in float alpha;
out vec4 color;

void main() {
  color = vec4(tint * alpha, 0.0); // premultiplied and additive
}
`,w=`#version 300 es
precision highp float;
layout(location = 0) in vec4 place; // xyz = position, w = seed
uniform mat4 viewProjection;
uniform float clock, pixelsPerUnit, strength;
out float alpha;

void main() {
  float s = place.w;
  vec3 p = place.xyz;
  // A slow rise with a sideways sway; a mote that leaves at the top returns at the bottom.
  p.y = mod(p.y + clock * 0.025 * (0.4 + s) + 2.6, 5.2) - 2.6;
  p.x += sin(clock * 0.13 + s * 40.0) * 0.22;
  p.z += cos(clock * 0.11 + s * 23.0) * 0.18;
  gl_Position = viewProjection * vec4(p, 1.0);
  gl_PointSize = (0.007 + 0.013 * fract(s * 7.3)) * pixelsPerUnit / gl_Position.w;
  float twinkle = 0.6 + 0.4 * sin(clock * (0.5 + s) + s * 50.0);
  alpha = (0.12 + 0.3 * fract(s * 13.7)) * twinkle * strength;
}
`,T=`#version 300 es
precision highp float;
uniform vec3 tint;
in float alpha;
out vec4 color;

void main() {
  float r = length(gl_PointCoord - 0.5);
  color = vec4(tint * smoothstep(0.5, 0.1, r) * alpha, 0.0);
}
`,E=`#version 300 es
precision highp float;
// The petals as a surface, drawn into the depth buffer only: light on the far side of a
// petal stays hidden behind it. Nothing here reaches the screen.
layout(location = 0) in vec3 position;
uniform mat4 viewProjection, roseModel;
uniform float recede; // pushes the surface away, in clip-space depth

void main() {
  gl_Position = viewProjection * roseModel * vec4(position, 1.0);
  gl_Position.z += recede * gl_Position.w;
}
`,D=`#version 300 es
precision mediump float;
out vec4 color;

void main() {
  color = vec4(0.0);
}
`,O=[2/255,6/255,13/255],k=[180/255,212/255,226/255],ee=1.7,A=256,j=48;async function M(e,t,n,r){let i=await fetch(e,{signal:t});if(!i.ok)throw Error(`Unable to load ${e}`);let a=await createImageBitmap(await i.blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),o=n??a.width,s=r??a.height,c=(typeof OffscreenCanvas>`u`?Object.assign(document.createElement(`canvas`),{width:o,height:s}):new OffscreenCanvas(o,s)).getContext(`2d`,{willReadFrequently:!0});if(!c)throw Error(`2D canvas unavailable`);return c.drawImage(a,0,0,o,s),a.close(),{data:c.getImageData(0,0,o,s).data,width:o,height:s}}function N(e,t,n){let r=e.createProgram();if(!r)throw Error(`Unable to allocate a shader program`);for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);if(!t)throw Error(`Unable to allocate a shader`);e.shaderSource(t,a.replace(`//#ribbon`,y).replace(`//#skin`,v)),e.compileShader(t),e.attachShader(r,t),e.deleteShader(t)}return e.linkProgram(r),r}function P(e,t,n){if(!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t)||`Shader link failed`);return Object.fromEntries(n.map(n=>[n,e.getUniformLocation(t,n)]))}function te(){let e=[];for(let t=0;t<38;t++){let n=t/37*2-1;for(let t=0;t<200;t++)e.push(t/200,n,(t+1)/200,n)}for(let t=1;t<110;t++){let n=t/110;for(let t=0;t<12;t++)e.push(n,t/12*2-1,n,(t+1)/12*2-1)}return new Float32Array(e)}function ne(e){let t=new Float32Array(e*4);for(let n=0;n<e;n++)t[n*4]=(Math.random()-.5)*9,t[n*4+1]=(Math.random()-.5)*5.2,t[n*4+2]=(Math.random()-.5)*5+.5,t[n*4+3]=Math.random();return t}async function F(r,s,c){let l=r.getContext(`webgl2`,{alpha:!1,antialias:s.antialias,depth:!0,powerPreference:s.compact?`default`:`high-performance`});if(!l||!(`createVertexArray`in l))throw Error(`WebGL 2 unavailable`);let u=l,f=N(u,b,x),p=N(u,S,C),h=N(u,w,T),v=N(u,E,D),y=s.columns,F=await g(s.mesh,c).catch(()=>{c.throwIfAborted()}),I=F&&N(u,`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec2 uv;
layout(location=2) in vec3 normal;
uniform mat4 viewProjection, model;
uniform vec4 frame;
uniform float cameraDistance, lighting;
out vec3 place;
out vec3 facing;
out vec2 coords;

void main() {
  place = position;
  facing = normal;
  coords = uv;
  vec3 base = position;
  vec2 screen = frame.xy*base.xy+frame.zw;
  float k = mix(1.0 - frame.y*base.z/cameraDistance,1.0,lighting);
  base.xy = (screen*k-frame.zw)/frame.xy;
  gl_Position = viewProjection*model*vec4(base,1.0);
}
`,`#version 300 es
precision highp float;
//#skin
in vec3 place;
in vec3 facing;
in vec2 coords;
out vec4 color;

void main() {
  vec3 stone = texture(skin,coords).rgb;
  if (morph > 0.0) {
    // Dither in object space so the erosion stays still when scrolling stops.
    vec3 cell = fract(floor(place*480.) * vec3(0.1031,0.1030,0.0973));
    cell += dot(cell,cell.yzx+33.33);
    float grain = fract((cell.x+cell.y)*cell.z);
    if (morph > releaseAt(place,grain)+0.012) discard;
  }
  color = vec4(marble(stone,place,facing),1.0);
}
`),L=F?_(F.mesh,s.compact?18e4:54e4):await ae(s,c);c.throwIfAborted();let re=`uv`in L?3:4,ie=F?.mesh.indices.length??0;async function ae(r,o){let s=Math.round(y*n.height/n.width),[c,l,u,d]=await Promise.all([M(r.color,o,y,s),M(r.volume,o),M(r.back,o,y,s),r.surround?M(r.surround,o):void 0]);if(o.aborted)throw Error(`Released before the first draw`);let f=t(l.data,l.width,l.height),p=e=>a(e,f.width,f.height,y,s);return i({columns:y,rows:s,color:c.data,backColor:u.data,front:{depth:p(f.front.depth),cover:p(f.front.cover)},back:{depth:p(f.back.depth),cover:p(f.back.cover)},surround:d&&e(d.data,d.width,d.height)})}let R=s.compact?352:Math.min(1536,Math.floor(L.count*.85/A)),oe=A*R,z=[],se=[],B=[],V=e=>{let t=u.createBuffer();if(!t)throw Error(`Unable to allocate a vertex buffer`);return z.push(t),u.bindBuffer(u.ARRAY_BUFFER,t),u.bufferData(u.ARRAY_BUFFER,e,u.STATIC_DRAW),t},H=()=>{let e=u.createVertexArray();if(!e)throw Error(`Unable to allocate a vertex array`);return se.push(e),u.bindVertexArray(e),e},ce=e=>{let t=u.createTexture();if(!t)throw Error(`Unable to allocate a texture`);B.push(t),u.activeTexture(u.TEXTURE0+e),u.bindTexture(u.TEXTURE_2D,t),u.texImage2D(u.TEXTURE_2D,0,u.RGBA32F,A,R,0,u.RGBA,u.FLOAT,null);for(let e of[u.TEXTURE_MIN_FILTER,u.TEXTURE_MAG_FILTER])u.texParameteri(u.TEXTURE_2D,e,u.NEAREST);for(let e of[u.TEXTURE_WRAP_S,u.TEXTURE_WRAP_T])u.texParameteri(u.TEXTURE_2D,e,u.CLAMP_TO_EDGE)};c.addEventListener(`abort`,()=>{if(!u.isContextLost()){u.bindVertexArray(null),u.useProgram(null);for(let e of se)u.deleteVertexArray(e);for(let e of z)u.deleteBuffer(e);for(let e of B)u.deleteTexture(e);for(let e of[f,p,h,v])u.deleteProgram(e);I&&u.deleteProgram(I)}},{once:!0});function U(e,t,n,r,i=!0){V(t),u.enableVertexAttribArray(e),u.vertexAttribPointer(e,n,r,i,0,0)}function le(e,t){let{mesh:n,image:r}=e,i=H();U(0,n.positions,3,u.FLOAT,!1),U(1,n.uv,2,u.UNSIGNED_SHORT),U(2,n.normals,3,u.BYTE);let a=u.createBuffer();if(!a)throw Error(`Unable to allocate sculpture indices`);z.push(a),u.bindBuffer(u.ELEMENT_ARRAY_BUFFER,a),u.bufferData(u.ELEMENT_ARRAY_BUFFER,n.indices,u.STATIC_DRAW);let s=u.createTexture();if(!s)throw Error(`Unable to allocate sculpture texture`);B.push(s),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,s),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,r),r.close(),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.LINEAR),u.generateMipmap(u.TEXTURE_2D),u.useProgram(t);let c=P(u,t,[`viewProjection`,`model`,`frame`,`cameraDistance`,`lighting`,`light`,`morph`,`skin`]);return u.uniform1i(c.skin,2),u.uniform1f(c.cameraDistance,o.distance),{array:i,program:t,params:c}}let W=F&&I?le(F,I):void 0,ue=H();U(0,L.positions,3,u.FLOAT,!1),`uv`in L?U(1,L.uv,2,u.UNSIGNED_SHORT):U(1,L.tones,4,u.UNSIGNED_BYTE),U(2,L.normals,re,u.BYTE),U(3,L.seeds,2,u.UNSIGNED_SHORT);let de=te(),fe=H();V(de),u.enableVertexAttribArray(0),u.vertexAttribPointer(0,2,u.FLOAT,!1,0,0);let pe=s.compact?360:700,me=H();V(ne(pe)),u.enableVertexAttribArray(0),u.vertexAttribPointer(0,4,u.FLOAT,!1,0,0);let G=d(s.compact),K=new Float32Array(G.vertices.length/10*3);for(let e=0;e<K.length/3;e++)K.set(G.vertices.subarray(e*10,e*10+3),e*3);let he=H();V(K),u.enableVertexAttribArray(0),u.vertexAttribPointer(0,3,u.FLOAT,!1,0,0);let q=u.createBuffer();if(!q)throw Error(`Unable to allocate an index buffer`);z.push(q),u.bindBuffer(u.ELEMENT_ARRAY_BUFFER,q),u.bufferData(u.ELEMENT_ARRAY_BUFFER,G.indices,u.STATIC_DRAW),u.bindVertexArray(null),ce(0),ce(1);let ge=!1,J=-1,Y=new Float32Array(A*j*4),X=new Float32Array(A*j*4);function _e(e){if(c.aborted||u.isContextLost())return;let t=Math.min(j,R-e),n=m(oe,Math.random,e*A,(e+t)*A);for(let e=0;e<t*A;e++){let t=e*8;Y.set(n.subarray(t,t+3),e*4),Y[e*4+3]=n[t+6],X.set(n.subarray(t+3,t+6),e*4),X[e*4+3]=n[t+7]}for(let[n,r]of[Y,X].entries())u.activeTexture(u.TEXTURE0+n),u.texSubImage2D(u.TEXTURE_2D,0,0,e,A,t,u.RGBA,u.FLOAT,r);e+t<R?setTimeout(_e,0,e+t):J=performance.now()}let Z=P(u,f,[`viewProjection`,`model`,`roseModel`,`onMesh`,`skin`,`rosePlaces`,`roseFacing`,`roseGrid`,`clock`,`spread`,`morph`,`lighting`,`pointSize`,`moteSize`,`dim`,`rose`,`roseScatter`,`cameraDistance`,`keep`,`light`,`roseLight`,`tint`,`frame`]),Q=P(u,p,[`viewProjection`,`model`,`clock`,`spread`,`strength`,`tint`]),ve=P(u,v,[`viewProjection`,`roseModel`,`recede`]),$=P(u,h,[`viewProjection`,`clock`,`pixelsPerUnit`,`strength`,`tint`]);if(u.useProgram(f),u.uniform1i(Z.onMesh,+!!W),u.uniform1i(Z.skin,W?2:0),u.uniform1i(Z.rosePlaces,0),u.uniform1i(Z.roseFacing,1),u.uniform2i(Z.roseGrid,A,oe),u.uniform1f(Z.cameraDistance,o.distance),u.uniform3f(Z.tint,...k),u.uniform2f(Z.keep,Math.min(1,(s.compact?26e3:45e3)/L.count),Math.min(1,oe/L.count)),u.useProgram(p),u.uniform3f(Q.tint,...k),u.useProgram(h),u.uniform3f($.tint,...k),u.clearColor(O[0],O[1],O[2],1),u.enable(u.DEPTH_TEST),u.depthFunc(u.LESS),u.enable(u.BLEND),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA),u.getError()!==u.NO_ERROR)throw Error(`Sculpture initialization failed`);let ye=e=>e/(2*Math.tan(o.fov/2));function be(e,t){let i=Math.min(t,2,2560/Math.max(e.width,e.height)),a=Math.max(1,Math.round(e.width*i)),o=Math.max(1,Math.round(e.height*i));(r.width!==a||r.height!==o)&&(r.width=a,r.height=o);let s=ye(o);u.viewport(0,0,a,o),u.depthMask(!0),u.clear(u.COLOR_BUFFER_BIT|u.DEPTH_BUFFER_BIT),ge||(ge=!0,setTimeout(_e,0,0));let c=J<0?0:Math.min(1,(performance.now()-J)/900);if(e.shell>=0&&c===1&&(u.useProgram(v),u.uniformMatrix4fv(ve.viewProjection,!1,e.viewProjection),u.uniformMatrix4fv(ve.roseModel,!1,e.roseModel),u.uniform1f(ve.recede,e.shell),u.colorMask(!1,!1,!1,!1),u.bindVertexArray(he),u.drawElements(u.TRIANGLES,G.indices.length,u.UNSIGNED_INT,0),u.colorMask(!0,!0,!0,!0)),W&&e.morph<.62){let{params:t}=W;u.useProgram(W.program),u.uniformMatrix4fv(t.viewProjection,!1,e.viewProjection),u.uniformMatrix4fv(t.model,!1,e.model),u.uniform4f(t.frame,...e.frame),u.uniform1f(t.lighting,e.lighting),u.uniform3f(t.light,...e.light),u.uniform1f(t.morph,e.morph),u.bindVertexArray(W.array),u.drawElements(u.TRIANGLES,ie,u.UNSIGNED_SHORT,0)}(!W||e.morph>0)&&(u.useProgram(f),u.uniformMatrix4fv(Z.viewProjection,!1,e.viewProjection),u.uniformMatrix4fv(Z.model,!1,e.model),u.uniformMatrix4fv(Z.roseModel,!1,e.roseModel),u.uniform1f(Z.clock,e.clock),u.uniform1f(Z.spread,e.spread),u.uniform1f(Z.morph,e.morph),u.uniform1f(Z.lighting,e.lighting),u.uniform1f(Z.pointSize,n.width/y*e.scale*ee*s),u.uniform1f(Z.moteSize,.0042*s),u.uniform1f(Z.dim,e.dim),u.uniform1f(Z.rose,e.rose*c),u.uniform1f(Z.roseScatter,e.scatter),u.uniform3f(Z.light,...e.light),u.uniform3f(Z.roseLight,...e.roseLight),u.uniform4f(Z.frame,...e.frame),u.bindVertexArray(ue),u.drawArrays(u.POINTS,0,L.count)),u.depthMask(!1),e.veil>.002&&(u.useProgram(p),u.uniformMatrix4fv(Q.viewProjection,!1,e.viewProjection),u.uniformMatrix4fv(Q.model,!1,e.model),u.uniform1f(Q.clock,e.clock),u.uniform1f(Q.spread,e.spread),u.uniform1f(Q.strength,e.veil),u.bindVertexArray(fe),u.drawArrays(u.LINES,0,de.length/2)),e.motes>.002&&(u.useProgram(h),u.uniformMatrix4fv($.viewProjection,!1,e.viewProjection),u.uniform1f($.clock,e.clock),u.uniform1f($.pixelsPerUnit,s),u.uniform1f($.strength,e.motes),u.bindVertexArray(me),u.drawArrays(u.POINTS,0,pe)),u.bindVertexArray(null)}return{points:L.count,draw:be}}export{F as createEngine};