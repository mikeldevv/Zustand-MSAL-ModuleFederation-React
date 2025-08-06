const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  webpack: {
    configure: (config) => {
      config.plugins.push(
        new ModuleFederationPlugin({
          name: "mfe_shell",
          filename: "remoteEntry.js",
          remotes: {
            mfeA: "mfeA@http://localhost:3001/remoteEntry.js",
            mfeB: "mfeB@http://localhost:3002/remoteEntry.js",
          },
          exposes: {
            "./useThemeStore": "./src/store/useThemeStore.ts",
            "./useAuth": "./src/hooks/useAuth.ts",
          },
          shared: {
            react: { singleton: true, eager: true },
            "react-dom": { singleton: true, eager: true },
            "@fluentui/react-components": { singleton: true, eager: true },
            zustand: { singleton: true, eager: true },
          },
        })
      );

      return config;
    },
  },
};
