import cssnano from 'cssnano';
import postcssImport from 'postcss-import';
import postcssModules from 'postcss-modules';
import postcssCSStoESM from '../scripts/postcss-css-to-esm.mjs';
import cssLayersPlugin from './layers-plugin.js';

export function postcssConfigFactory(packageName) {
  return {
    plugins: [
      postcssImport(),
      cssLayersPlugin(),
      postcssModules({
        // generateScopedName: '[name]__[local]___[hash:base64:5]',
        getJSON: () => {
          return null;
        },
        globalModulePaths: [/\/\w+(?!\.module)\.css$/],
      }),
      cssnano({
        options: {
          merge: { rules: false }, // https://github.com/cssnano/cssnano/issues/730
        },
      }),
      postcssCSStoESM({ toReplace: 'src', packageName }),
    ],
  };
}
