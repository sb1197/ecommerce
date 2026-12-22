const HTMLWebpackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin.js");

module.exports = {
  mode: "development",
  devServer: {
    port: 8082,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "*",
      "Cross-Origin-Resource-Policy": "cross-origin", // Add this line to allow cross-origin requests
    },
  },
  plugins: [
    new HTMLWebpackPlugin({
      template: "./public/index.html",
    }),
    new ModuleFederationPlugin({
      name: "cart", // The name of the remote module, which will be used by the host application to reference this remote module.
      filename: "remoteEntry.js", // The name of the file that will be generated for the remote entry point and is used by the host application to load the remote module.
      exposes: {
        "./CartShow": "./src/index",
      },
      // Add shared dependencies here if you want to share any or other libraries between the host and remote applications
      shared: {
        react: {
          singleton: true, // Ensure only one instance of React or the package mentioned is used across the host and remote applications
        },
        "webpack-dev-server": {
          version: "^6.0.0", // Specify the version of webpack-dev-server to be shared
          singleton: true, // Ensure only one instance of webpack-dev-server is used across the host and remote applications
        },
      },
    }),
  ],
};
