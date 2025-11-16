import React, { useEffect, useRef } from "react";

export default function BrainNetwork() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let blockchainNodes = [];
    let particles = [];
    let connections = [];
    let initializeConnections;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Reinitialize connections and particles after resize
      if (initializeConnections) {
        initializeConnections();
      }
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Blockchain Node class for background circuit
    class BlockchainNode {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = 3 + Math.random() * 4;
        this.pulse = Math.random() * Math.PI * 2;
        this.pulseSpeed = 0.02 + Math.random() * 0.03;
        this.opacity = 0.3 + Math.random() * 0.4;
      }

      update() {
        this.pulse += this.pulseSpeed;
      }

      draw() {
        const pulseValue = Math.sin(this.pulse) * 0.5 + 0.5;

        ctx.save();
        ctx.shadowBlur = 10;
        ctx.shadowColor = `rgba(139, 92, 246, ${this.opacity * pulseValue})`;
        ctx.fillStyle = `rgba(139, 92, 246, ${this.opacity * pulseValue})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        // Small cross for circuit board look
        ctx.strokeStyle = `rgba(34, 211, 238, ${this.opacity * 0.5})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(this.x - 5, this.y);
        ctx.lineTo(this.x + 5, this.y);
        ctx.moveTo(this.x, this.y - 5);
        ctx.lineTo(this.x, this.y + 5);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Particle class for moving particles along connections
    class Particle {
      constructor(startX, startY, endX, endY) {
        this.startX = startX;
        this.startY = startY;
        this.endX = endX;
        this.endY = endY;
        this.progress = Math.random(); // Random starting position
        this.speed = 0.003 + Math.random() * 0.005; // Random speed
        this.size = 2 + Math.random() * 2;
        this.opacity = 0.6 + Math.random() * 0.4;
      }

      update() {
        this.progress += this.speed;
        if (this.progress >= 1) {
          this.progress = 0; // Reset to start
        }
      }

      draw() {
        // Calculate current position along the line
        const x = this.startX + (this.endX - this.startX) * this.progress;
        const y = this.startY + (this.endY - this.startY) * this.progress;

        ctx.save();
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(34, 211, 238, ${this.opacity})`;
        ctx.fillStyle = `rgba(34, 211, 238, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(x, y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Draw blockchain grid background
    function drawBlockchainGrid() {
      ctx.save();

      // Grid lines - horizontal
      ctx.strokeStyle = "rgba(139, 92, 246, 0.08)";
      ctx.lineWidth = 1;
      const gridSize = 60;

      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Grid lines - vertical
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Circuit traces - random paths
      ctx.strokeStyle = "rgba(34, 211, 238, 0.15)";
      ctx.lineWidth = 2;

      for (let i = 0; i < 10; i++) {
        const startX = Math.random() * canvas.width;
        const startY = Math.random() * canvas.height;

        ctx.beginPath();
        ctx.moveTo(startX, startY);

        let currentX = startX;
        let currentY = startY;

        for (let j = 0; j < 5; j++) {
          const direction = Math.floor(Math.random() * 4);
          const length = 50 + Math.random() * 100;

          switch (direction) {
            case 0:
              currentX += length;
              break; // right
            case 1:
              currentX -= length;
              break; // left
            case 2:
              currentY += length;
              break; // down
            case 3:
              currentY -= length;
              break; // up
          }

          ctx.lineTo(currentX, currentY);
        }

        ctx.stroke();
      }

      ctx.restore();
    }

    // Initialize blockchain nodes
    const nodeCount = window.innerWidth > 768 ? 50 : 30;
    for (let i = 0; i < nodeCount; i++) {
      blockchainNodes.push(new BlockchainNode());
    }

    // Function to initialize connections and particles
    initializeConnections = function () {
      connections = [];
      particles = [];

      // Find all connections between nodes
      for (let i = 0; i < blockchainNodes.length; i++) {
        for (let j = i + 1; j < blockchainNodes.length; j++) {
          const node1 = blockchainNodes[i];
          const node2 = blockchainNodes[j];
          const dx = node2.x - node1.x;
          const dy = node2.y - node1.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            connections.push({
              startX: node1.x,
              startY: node1.y,
              endX: node2.x,
              endY: node2.y,
            });

            // Create particle for only 30% of connections
            if (Math.random() < 0.3) {
              particles.push(new Particle(node1.x, node1.y, node2.x, node2.y));
            }
          }
        }
      }
    };

    // Initialize connections on start
    initializeConnections();

    // Animation loop
    function animate() {
      // Fade effect instead of clear
      ctx.fillStyle = "rgba(10, 10, 31, 0.2)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw blockchain grid background
      drawBlockchainGrid();

      // Update and draw blockchain nodes
      blockchainNodes.forEach((node) => {
        node.update();
        node.draw();
      });

      // Draw connections between blockchain nodes
      ctx.save();
      ctx.strokeStyle = "rgba(139, 92, 246, 0.1)";
      ctx.lineWidth = 1;
      connections.forEach((conn) => {
        ctx.beginPath();
        ctx.moveTo(conn.startX, conn.startY);
        ctx.lineTo(conn.endX, conn.endY);
        ctx.stroke();
      });
      ctx.restore();

      // Update and draw particles
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
