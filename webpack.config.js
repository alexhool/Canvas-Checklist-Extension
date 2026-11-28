var webpack = require('webpack'),
  path = require('path'),
  env = require('./utils/env'),
  { CleanWebpackPlugin } = require('clean-webpack-plugin'),
  CopyWebpackPlugin = require('copy-webpack-plugin'),
  HtmlWebpackPlugin = require('html-webpack-plugin'),
  TerserPlugin = require('terser-webpack-plugin');

var fileExtensions = [
  'jpg',
  'jpeg',
  'png',
  'gif',
  'eot',
  'otf',
  'svg',
  'ttf',
  'woff',
  'woff2',
];

var options = () => {
  let opts = {
    mode: 'production',
    entry: {
      options: path.join(__dirname, 'src', 'pages', 'Options', 'index.ts'),
      contentScript: path.join(
        __dirname,
        'src',
        'pages',
        'Content',
        'index.ts'
      ),
    },
    output: {
      path: path.resolve(__dirname, 'build'),
      filename: '[name].bundle.js',
      publicPath: '/',
    },
    module: {
      rules: [
        {
          // look for .css or .scss files
          test: /\.(css)$/,
          // in the `src` directory
          exclude: /react-day-picker/,
          use: [
            {
              loader: 'style-loader',
            },
            {
              loader: 'css-loader',
              // Bundled fonts load from the extension root
              options: { url: (url) => !url.startsWith('/fonts/') },
            },
          ],
        },
        {
          // Date picker styles, injected only while a picker is mounted
          test: /\.(css)$/,
          include: /react-day-picker/,
          use: [
            {
              loader: 'style-loader',
              options: { injectType: 'lazyStyleTag' },
            },
            {
              loader: 'css-loader',
            },
          ],
        },
        {
          test: new RegExp('.(' + fileExtensions.join('|') + ')$'),
          loader: 'file-loader',
          options: {
            name: '[name].[ext]',
          },
          exclude: /node_modules/,
        },
        {
          test: /\.html$/,
          loader: 'html-loader',
          exclude: /node_modules/,
        },
        { test: /\.(ts|tsx)$/, loader: 'ts-loader', exclude: /node_modules/ },
      ],
    },
    resolve: {
      extensions: fileExtensions
        .map((extension) => '.' + extension)
        .concat(['.js', '.jsx', '.ts', '.tsx', '.css']),
    },
    plugins: [
      new webpack.ProgressPlugin(),
      // clean the build folder
      new CleanWebpackPlugin({
        verbose: true,
        cleanStaleWebpackAssets: false,
      }),
      // expose and write the allowed env vars on the compiled bundle
      new webpack.EnvironmentPlugin(['NODE_ENV']),
      new CopyWebpackPlugin({
        patterns: [
          {
            from: 'src/manifest.json',
            to: path.join(__dirname, 'build', 'manifest.json'),
            force: true,
            transform: function (content) {
              // generates the manifest file using the package.json informations
              return Buffer.from(
                JSON.stringify({
                  description: process.env.npm_package_description,
                  version: process.env.npm_package_version,
                  ...JSON.parse(content.toString()),
                })
              );
            },
          },
        ],
      }),
      new CopyWebpackPlugin({
        patterns: [
          {
            from: 'src/pages/Content/content.styles.css',
            to: path.join(__dirname, 'build'),
            force: true,
          },
          {
            from: 'node_modules/@fontsource/lato/files/lato-latin-400-normal.woff2',
            to: path.join(__dirname, 'build', 'fonts'),
            force: true,
          },
        ],
      }),
      new CopyWebpackPlugin({
        patterns: [
          {
            from: 'src/assets/img',
            to: path.join(__dirname, 'build'),
            force: true,
          },
        ],
      }),
      new HtmlWebpackPlugin({
        template: path.join(__dirname, 'src', 'pages', 'Options', 'index.html'),
        filename: 'options.html',
        chunks: ['options'],
        cache: false,
      }),
      new HtmlWebpackPlugin({
        template: path.join(__dirname, 'src', 'pages', 'Popup', 'index.html'),
        filename: 'popup.html',
        chunks: ['popup'],
        cache: false,
      }),
      new webpack.DefinePlugin({
        'process.env.DEMO': JSON.stringify(env.DEMO),
      }),
    ],
    infrastructureLogging: {
      level: 'info',
    },
    optimization: {
      minimize: true,
      minimizer: [
        new TerserPlugin({
          extractComments: false,
        }),
      ],
    },
  };

  return opts;
};

module.exports = options;
