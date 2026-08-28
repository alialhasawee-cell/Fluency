import React, { useEffect, useRef } from 'react';

export const ShaderBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl');
    if (!gl) return;

    // Vertex shader
    const vsSource = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    // Fragment shader: deep oceanic dark-navy fluid wave with subtle cyan & gold shimmer
    const fsSource = `
      precision mediump float;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform vec2 u_mouse;

      void main() {
        vec2 st = gl_FragCoord.xy / u_resolution.xy;
        st.x *= u_resolution.x / u_resolution.y;

        vec2 mouse = u_mouse / u_resolution.xy;
        mouse.x *= u_resolution.x / u_resolution.y;

        float t = u_time * 0.25;

        // Fluid undulating wave mathematics
        float wave1 = sin(st.x * 2.2 + t * 0.8 + sin(st.y * 1.5 + t * 0.5)) * 0.5 + 0.5;
        float wave2 = cos(st.y * 3.1 - t * 0.6 + cos(st.x * 1.8 - t * 0.4)) * 0.5 + 0.5;
        float wave3 = sin((st.x + st.y) * 2.5 + t * 1.1) * 0.5 + 0.5;

        float combined = (wave1 * 0.45 + wave2 * 0.35 + wave3 * 0.2);

        // Distance to mouse pointer for interactive ambient lighting
        float distToMouse = distance(st, mouse);
        float mouseGlow = smoothstep(0.6, 0.0, distToMouse) * 0.15;

        // Base obsidian black color (#080808)
        vec3 colorBase = vec3(0.0313, 0.0313, 0.0313);
        // Container dark surface (#141414)
        vec3 colorMid = vec3(0.0784, 0.0784, 0.0784);
        // Immersive Warm Orange / Amber (#f97316)
        vec3 colorOrange = vec3(0.976, 0.451, 0.086);
        // Deep Electric Indigo / Blue (#3b82f6)
        vec3 colorBlue = vec3(0.231, 0.510, 0.965);
        // Subtle Cyan Shimmer (#38bdf8)
        vec3 colorCyan = vec3(0.220, 0.741, 0.973);

        vec3 col = mix(colorBase, colorMid, combined * 0.8);
        col += colorOrange * (pow(combined, 4.0) * 0.22 + mouseGlow * 0.8);
        col += colorBlue * (pow(wave2, 3.8) * 0.16);
        col += colorCyan * (pow(wave3, 4.2) * 0.08);

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    // Compile helper
    const createShader = (gl: WebGLRenderingContext, type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = createShader(gl, gl.VERTEX_SHADER, vsSource);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      return;
    }

    const positionAttributeLocation = gl.getAttribLocation(program, 'position');
    const resolutionUniformLocation = gl.getUniformLocation(program, 'u_resolution');
    const timeUniformLocation = gl.getUniformLocation(program, 'u_time');
    const mouseUniformLocation = gl.getUniformLocation(program, 'u_mouse');

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1, -1,
         1, -1,
        -1,  1,
        -1,  1,
         1, -1,
         1,  1,
      ]),
      gl.STATIC_DRAW
    );

    let animationFrameId: number;
    let startTime = performance.now();
    let mousePos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const handleMouseMove = (e: MouseEvent) => {
      mousePos = { x: e.clientX, y: window.innerHeight - e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);

    const resize = () => {
      if (!canvas) return;
      const displayWidth = window.innerWidth;
      const displayHeight = window.innerHeight;
      if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
        canvas.width = displayWidth;
        canvas.height = displayHeight;
        gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
      }
    };

    window.addEventListener('resize', resize);
    resize();

    const render = () => {
      const now = performance.now();
      const time = (now - startTime) * 0.001;

      gl.useProgram(program);
      gl.enableVertexAttribArray(positionAttributeLocation);
      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.vertexAttribPointer(positionAttributeLocation, 2, gl.FLOAT, false, 0, 0);

      gl.uniform2f(resolutionUniformLocation, canvas.width, canvas.height);
      gl.uniform1f(timeUniformLocation, time);
      gl.uniform2f(mouseUniformLocation, mousePos.x, mousePos.y);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-60"
        style={{ width: '100vw', height: '100vh' }}
      />
      {/* Immersive UI ambient glowing orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-orange-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[100px]" />
      <div className="absolute top-[45%] right-[20%] w-[25%] h-[25%] bg-orange-500/5 rounded-full blur-[140px]" />
    </div>
  );
};
