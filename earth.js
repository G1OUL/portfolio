import * as THREE from "three";

// Orthographic ray/sphere intersection keeps the horizon smooth even at close range.
export async function createEarth() {
  const loader = new THREE.TextureLoader();
  const [day, night, clouds] = await Promise.all(
    ["daymap", "nightmap", "clouds"].map(async (name) => {
      const map = await loader.loadAsync("./assets/" + name + ".jpg");
      map.wrapS = THREE.RepeatWrapping;
      return map;
    }),
  );
  const uniforms = {
    day: { value: day },
    night: { value: night },
    clouds: { value: clouds },
    aspect: { value: 1 },
    radius: { value: 1 },
    center: { value: 0 },
    angle: { value: 0 },
    fade: { value: 0 },
  };
  const surface = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    uniforms,
    vertexShader: `
   varying vec2 coord;
   void main(){
    coord=position.xy;
    gl_Position=vec4(position.xy,0.,1.);
   }`,
    fragmentShader: `
   varying vec2 coord;
   uniform sampler2D day,night,clouds;
   uniform float aspect,radius,center,angle,fade;
   void main(){
    vec2 xy=vec2(coord.x*aspect,coord.y-center)/radius;
    float dist=length(xy);
    float gap=(dist-1.)*radius;
    float rim=exp(-max(0.,gap)*16.);
    if(dist>1.){
      gl_FragColor=vec4(mix(vec3(.02,.29,1.),vec3(.42,.88,1.),rim*rim*rim),rim*fade);
      return;
    }
    vec3 normal=vec3(xy,sqrt(max(0.,1.-dist*dist)));
    vec3 axis=normal;
    axis.xy=mat2(.917,-.399,.399,.917)*axis.xy;
    axis.yz=mat2(.98,.199,-.199,.98)*axis.yz;
    vec2 uv=vec2(.5+(atan(axis.x,axis.z)+angle)/6.283185,.5+asin(clamp(axis.y,-1.,1.))/3.141593);
    float sun=dot(normal,normalize(vec3(-.91,.52,.12)));
    float lit=smoothstep(-.16,.28,sun);
    vec3 land=texture2D(day,uv).rgb;
    float cloud=texture2D(clouds,uv).r;
    vec3 city=texture2D(night,uv).rgb;
    vec3 color=mix(city*1.55+land*.085+cloud*.055,mix(land,vec3(1.),cloud*.88)*(.5+.63*max(0.,sun)),lit);
    color+=vec3(.09,.37,.85)*pow(1.-normal.z,2.);
    color+=vec3(.42,.66,.8)*exp(gap*100.);
    gl_FragColor=vec4(color,fade);
   }`,
  });
  const globe = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), surface);
  globe.frustumCulled = false;
  globe.renderOrder = 2;
  globe.update = (p, aspect) => {
    const end = Math.min(0.71, aspect * 0.83);
    const pullback = 1 - Math.pow(1 - Math.min(1, p * 1.4), 3);
    const r = THREE.MathUtils.lerp(3.6, end, pullback);
    uniforms.aspect.value = aspect;
    uniforms.radius.value = r;
    uniforms.center.value =
      THREE.MathUtils.lerp(-0.65, end, THREE.MathUtils.smoothstep(p, 0, 0.65)) -
      r;
    uniforms.angle.value = 1.25 + p * 5.5;
    uniforms.fade.value = THREE.MathUtils.smoothstep(p, 0, 0.12);
    globe.visible = p > 0;
  };
  return globe;
}
