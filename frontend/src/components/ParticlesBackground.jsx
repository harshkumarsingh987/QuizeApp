import Particles from "react-tsparticles";

const ParticlesBackground = () => {
  return (
    <Particles
      options={{
        background: {
          color: {
            value: "#0f172a",
          },
        },

        fpsLimit: 60,

        particles: {
          number: {
            value: 60,
          },

          color: {
            value: "#ffffff",
          },

          links: {
            enable: true,
            color: "#ffffff",
            distance: 150,
          },

          move: {
            enable: true,
            speed: 2,
          },

          size: {
            value: 2,
          },

          opacity: {
            value: 0.5,
          },
        },
      }}
    />
  );
};

export default ParticlesBackground;