#version 300 es
// SPDX-License-Identifier: Apache-2.0
// Visual inspiration: Areesha Fatima (@areeshhaa)
// https://x.com/areeshhaa/status/2137552043342701037
precision highp float;

uniform vec2 uResolution; // drawing buffer in pixels
uniform float uTime;      // seconds, freeze at 0 for a still
uniform float uScale;     // pattern size, 1 by default
uniform float uRelief;    // 0 for plain light, 1 for full glass
out vec4 fragColor;

vec3 lightField(vec2 uv) {
    float h = uv.y + .09*cos(5.4*uv.x - .41*uTime) + .07*uv.x;
    vec3 c = mix(vec3(1,.94,.72),vec3(1,.43,.15),smoothstep(.02,.34,h));
    c = mix(c,vec3(.99,.14,.47),smoothstep(.26,.58,h));
    c = mix(c,vec3(.51,.082,.53),smoothstep(.47,.82,h));
    return mix(c,vec3(.082,.035,.24),smoothstep(.68,1.01,h));
}

void main() {
    vec2 uv = gl_FragCoord.xy/uResolution;
    float pitch = max(1.0,min(uResolution.x,uResolution.y)*uScale/17.0);
    vec2 p = (gl_FragCoord.xy-.5*uResolution)/pitch;
    float bend = .98*sin(.62*p.y + .68*uTime) + .28*cos(.91*p.y + .18*p.x - .38*uTime);
    float phase = 6.2831853*(p.x + bend);
    float r = uRelief*(1.0-smoothstep(1.2,3.6,fwidth(phase)));
    float slope = sin(phase);
    vec3 c = lightField(uv + r*vec2(.089*slope,.049*cos(phase+.46*p.y)));
    float band = pow(.5+.5*cos(phase-.97),6.0);
    c *= 1.0 + r*(.19*cos(phase) - .14*band);
    c += r*vec3(1,.85,.67)*(.23*band + .035*slope);
    fragColor = vec4(c,1);
}
