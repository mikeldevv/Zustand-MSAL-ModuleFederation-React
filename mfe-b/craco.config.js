const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  webpack: {
    configure: (config) => {
      config.output.publicPath = process.env.MFE_B_PUBLIC_PATH || "http://localhost:3002/";

      if (!config.plugins) {
        config.plugins = [];
      }

      config.plugins.push(
        new ModuleFederationPlugin({
          name: "mfeB",
          filename: "remoteEntry.js",
          remotes: {
            mfe_shell: `mfe_shell@${process.env.MFE_SHELL_REMOTE_URL || "http://localhost:3000/remoteEntry.js"}`,
          },
          exposes: {
            "./MfeBApp": "./src/MfeBApp",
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
