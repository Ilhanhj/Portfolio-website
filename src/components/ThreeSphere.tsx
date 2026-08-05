/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
  color?: string;
  size?: number;
}

export default function ThreeSphere() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [dimensions, setDimensions] = useState({ width: 450, height: 450 });

  useEffect(() => {
    // Dynamic resizing using ResizeObserver
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        const size = Math.min(width, height) || 450;
        setDimensions({ width: size, height: size });
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let angleX = 0.003;
    let angleY = 0.003;

    // Generate 3D point cloud of a sphere
    const points: Point3D[] = [];
    const numPoints = 140;
    const radius = 120;

    // Fibonacci sphere distribution for perfect point distribution
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle
    for (let i = 0; i < numPoints; i++) {
      const y = 1 - (i / (numPoints - 1)) * 2; // y goes from 1 to -1
      const rad = Math.sqrt(1 - y * y); // radius at y
      const theta = phi * i; // golden angle increment

      const x = Math.cos(theta) * rad;
      const z = Math.sin(theta) * rad;

      points.push({
        x: x * radius,
        y: y * radius,
        z: z * radius,
        size: Math.random() * 2 + 1,
      });
    }

    // Generate orbit rings
    const orbitPoints: Point3D[] = [];
    const numOrbits = 3;
    const orbitRadius = 180;
    for (let o = 0; o < numOrbits; o++) {
      const tilt = (o - 1) * 0.4; // Tilt each ring differently
      for (let j = 0; j < 36; j++) {
        const theta = (j / 36) * Math.PI * 2;
        const x = Math.cos(theta) * orbitRadius;
        const z = Math.sin(theta) * orbitRadius;
        
        // Tilt rotation around Z
        const tiltedX = x * Math.cos(tilt);
        const tiltedY = x * Math.sin(tilt);

        orbitPoints.push({
          x: tiltedX,
          y: tiltedY,
          z: z,
          size: 1.2,
          color: "rgba(255, 255, 255, 0.25)"
        });
      }
    }

    // Track mouse input with spring physics
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      mouseRef.current.targetX = x * 0.003;
      mouseRef.current.targetY = y * 0.003;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Modern 3D Projection & Render loop
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const centerY = height / 2;

      // Mouse easing (Spring-like lag)
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      // Dynamic rotation rates influenced by mouse drag
      const currentAngleX = angleX + mouseRef.current.y * 0.15;
      const currentAngleY = angleY + mouseRef.current.x * 0.15;

      const cosX = Math.cos(currentAngleX);
      const sinX = Math.sin(currentAngleX);
      const cosY = Math.cos(currentAngleY);
      const sinY = Math.sin(currentAngleY);

      // Rotate and project points
      const projected = points.map((p) => {
        // Rotate around Y
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.x * sinY + p.z * cosY;

        // Rotate around X
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = p.y * sinX + z1 * cosX;

        // Perspective projection
        const scaleVal = 300 / (300 + z2); // 3D depth scaling
        const sx = x1 * scaleVal + centerX;
        const sy = y2 * scaleVal + centerY;

        return { sx, sy, depth: z2, point: p, scale: scaleVal };
      });

      // Project orbit ring elements
      const projectedOrbits = orbitPoints.map((p) => {
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.x * sinY + p.z * cosY;

        let y2 = p.y * cosX - z1 * sinX;
        let z2 = p.y * sinX + z1 * cosX;

        const scaleVal = 300 / (300 + z2);
        const sx = x1 * scaleVal + centerX;
        const sy = y2 * scaleVal + centerY;

        return { sx, sy, depth: z2, scale: scaleVal };
      });

      // Sort points by depth (painters algorithm) to support accurate transparency overlap
      projected.sort((a, b) => b.depth - a.depth);

      // Draw subtle orbital rings first (mesh background)
      ctx.beginPath();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
      ctx.lineWidth = 1;
      projectedOrbits.forEach((pt, index) => {
        // Draw links between sequential orbital points
        if (index % 36 === 0) {
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(pt.sx, pt.sy);
        } else {
          ctx.lineTo(pt.sx, pt.sy);
        }
      });
      ctx.stroke();

      // Draw glass sphere wireframe connections
      ctx.beginPath();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
      ctx.lineWidth = 0.8;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].sx - projected[j].sx;
          const dy = projected[i].sy - projected[j].sy;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Connect nearby points to form a organic glass geometry mesh
          if (dist < 42 && projected[i].depth < 40 && projected[j].depth < 40) {
            ctx.moveTo(projected[i].sx, projected[i].sy);
            ctx.lineTo(projected[j].sx, projected[j].sy);
          }
        }
      }
      ctx.stroke();

      // Render front and back point clusters
      projected.forEach((p) => {
        // Calculate point size & opacity based on perspective depth
        const depthOpacity = Math.max(0.1, Math.min(1.0, (140 - p.depth) / 240));
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.point.size! * p.scale, 0, Math.PI * 2);
        
        if (p.depth < 0) {
          // Foreground: Glowing dots
          ctx.fillStyle = `rgba(255, 255, 255, ${depthOpacity * 0.85})`;
          ctx.shadowColor = "#ffffff";
          ctx.shadowBlur = 6;
        } else {
          // Background points: Dimmer dots
          ctx.fillStyle = `rgba(110, 110, 110, ${depthOpacity * 0.5})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      });

      // Draw a subtle inner ambient light source inside the glass core
      ctx.beginPath();
      const grad = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, radius * 0.85);
      grad.addColorStop(0, "rgba(255, 255, 255, 0.08)");
      grad.addColorStop(0.5, "rgba(255, 255, 255, 0.02)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.arc(centerX, centerY, radius * 0.85, 0, Math.PI * 2);
      ctx.fill();

      // Increment rotation for continuous organic rotation
      angleX += 0.001;
      angleY += 0.0015;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [dimensions]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex items-center justify-center min-h-[300px] overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        width={dimensions.width}
        height={dimensions.height}
        className="block max-w-full h-auto cursor-grab active:cursor-grabbing"
      />
    </div>
  );
}
