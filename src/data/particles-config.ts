import type { ISourceOptions } from "@tsparticles/engine"; // Using @tsparticles/engine for types

export const particlesOptions: ISourceOptions = {
  name: "Deep Space Amethyst",
  particles: {
    number: {
      value: 60, // Fewer particles for a subtle effect
      density: {
        enable: true,
        value_area: 800,
      },
    },
    color: {
      value: ["#9D4EDD", "#2A2A4E", "#F0F0F0"], // Accent, Secondary, Text (for variety)
    },
    shape: {
      type: "circle",
    },
    opacity: {
      value: { min: 0.1, max: 0.6 }, // Random opacity for depth
      animation: {
        enable: true,
        speed: 0.5,
        minimumValue: 0.1,
        sync: false,
      },
    },
    size: {
      value: { min: 1, max: 3 }, // Small particles
      animation: {
        enable: true,
        speed: 2,
        minimumValue: 0.5,
        sync: false,
      },
    },
    links: {
      enable: true,
      distance: 150,
      color: "#F0F0F0", // Light links for contrast
      opacity: 0.2,
      width: 1,
    },
    move: {
      enable: true,
      speed: 0.4, // Slow movement
      direction: "none",
      random: true,
      straight: false,
      outModes: {
        default: "out",
      },
    },
  },
  interactivity: {
    detectsOn: "canvas",
    events: {
      onHover: {
        enable: true,
        mode: "grab", // Grab links mode
      },
      onClick: {
        enable: false, // No click events for simplicity
      },
    },
    modes: {
      grab: {
        distance: 140,
        links: {
          opacity: 0.5,
          color: "#9D4EDD", // Accent color for grab interaction
        },
      },
      repulse: { // Example of another mode, not enabled by default
        distance: 100,
        duration: 0.4,
      },
    },
  },
  background: {
    color: "transparent", // Transparent background to overlay on existing CSS
  },
  detectRetina: true,
  smooth: true,
};
