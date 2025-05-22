import React, { useCallback } from "react";
import Particles from "@tsparticles/react";
import type { Container, Engine } from "@tsparticles/engine";
// import { loadFull } from "tsparticles"; // if you're using the full bundle
import { loadSlim } from "@tsparticles/slim"; // if you're using the slim bundle
import { particlesOptions } from "../data/particles-config";

const HeroParticles: React.FC = () => {
  const particlesInit = useCallback(async (engine: Engine) => {
    console.log("Initializing tsParticles engine", engine);
    // you can initialize the tsParticles instance (engine) here, adding custom shapes or presets
    // this loads the tsparticles package bundle, it's a sample, you can load other bundles too
    // await loadFull(engine); // Load full bundle if needed
    await loadSlim(engine); // Load slim bundle
  }, []);

  const particlesLoaded = useCallback(
    async (container: Container | undefined) => {
      console.log("tsParticles container loaded", container);
    },
    []
  );

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      loaded={particlesLoaded}
      options={particlesOptions}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1, // Ensure it's behind other content
      }}
    />
  );
};

export default HeroParticles;
