import { useEffect, useRef } from 'react';
import { QUAD_VS, SATIN, SILK_FS } from '../../gl/shaders';

/**
 * The one background of the site: a single dark satin cloth as long as the page, which scrolls with it.
 * It stands still, so it is drawn once and again only when the page changes size.
 */
export default function SatinBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false });
    if (!gl) return;

    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, QUAD_VS], [gl.FRAGMENT_SHADER, SILK_FS]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const at = (name: string) => gl.getUniformLocation(program, name);
    gl.uniform1f(at('uTop'), 0);
    gl.uniform3fv(at('uA'), SATIN.a);
    gl.uniform3fv(at('uB'), SATIN.b);
    gl.uniform3fv(at('uC'), SATIN.c);
    const most = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), 8192);

    let drawn = '';
    const draw = () => {
      const width = canvas.clientWidth, height = canvas.clientHeight;
      if (!width || !height || drawn === `${width}x${height}`) return;
      drawn = `${width}x${height}`;
      canvas.width = Math.ceil(width * 0.6);
      canvas.height = Math.min(Math.ceil(height * 0.6), most);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(at('uRes'), width, height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    draw();
    // A window being resized reports many sizes; only the one it settles on is worth drawing
    let timer = 0;
    const observer = new ResizeObserver(() => { window.clearTimeout(timer); timer = window.setTimeout(draw, 90); });
    observer.observe(canvas);
    return () => { observer.disconnect(); window.clearTimeout(timer); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 h-full w-full" />;
}
