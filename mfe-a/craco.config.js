const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  webpack: {
    configure: (config) => {
      config.output.publicPath = "http://localhost:3001/";

      if (!config.plugins) {
        config.plugins = [];
      }

      config.plugins.push(
        new ModuleFederationPlugin({
          name: "mfeA",
          filename: "remoteEntry.js",
          remotes: {
            mfe_shell: "mfe_shell@http://localhost:3000/remoteEntry.js",
          },
          exposes: {
            "./MfeAApp": "./src/MfeAApp",
          },
          shared: {
            react: { singleton: true, eager: true },
            "react-dom": { singleton: true, eager: true },
            zustand: { singleton: true, eager: true },
            "@fluentui/react-components": { singleton: true, eager: true },
          },
        })
      );

      return config;
    },
  },
};
