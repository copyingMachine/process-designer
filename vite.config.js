import { defineConfig } from 'vite'
import { resolve } from "path";
import vue from '@vitejs/plugin-vue'
//组件自动引入
import Components from "unplugin-vue-components/vite";
//hooks自动引入
import AutoImport from "unplugin-auto-import/vite";
import { AntDesignVueResolver } from "unplugin-vue-components/resolvers";
import UnoCSS from 'unocss/vite'
export default defineConfig({
  // build: {
  //   lib: {
  //     entry: resolve(__dirname, 'src/components/index.js'),
  //     name: 'AntdDesignForm',
  //     fileName: 'index'
  //   },
  //   rollupOptions: {
  //     external: ['vue', 'vue-types', 'ant-design-vue', 'ant-design-vue/es', 'vuedraggable'],
  //     output: {
  //       globals: {
  //         vue: 'Vue',
  //         'ant-design-vue': 'Antd',
  //         'ant-design-vue/es': 'Antdes',
  //         vuedraggable: 'vuedraggable'
  //       },
  //       exports: 'named'
  //     }
  //   }
  // },
  plugins: [
    vue(),
    Components({
      resolvers: [
        AntDesignVueResolver({
          importStyle: false,
        }),
        (name) => {
          if (name.endsWith('Outlined') || name.endsWith('Filled'))
            return { name, from: '@ant-design/icons-vue' }
        },
      ],
    }),
    AutoImport({
      // targets to transform
      include: [/\.[tj]sx?$/, /\.vue$/, /\.vue\?vue/, /\.md$/],
      imports: [
        "vue",
      ],
    }),
    UnoCSS({
      presets: [],
      rules: [
        ...[['m', 'margin'], ['p', 'padding']].reduce((pre, item) => {
          [['t', 'top'], ['r', 'right'], ['b', 'bottom'], ['l', 'left']].forEach(i => {
            pre.push([new RegExp(`^${item[0] + i[0]}-(\\d+)$`), match => ({ [item[1] + '-' + i[1]]: `${match[1]}px` })])
          })
          pre.push([new RegExp(`^${item[0]}-(\\d+)$`), match => ({ [item[1]]: `${match[1]}px` })])
          pre.push([new RegExp(`^${item[0]}x-(\\d+)$`), match => ({
            [item[1] + '-left']: `${match[1]}px`, [item[1] + '-right']: `${match[1]}px`
          })])
          pre.push([new RegExp(`^${item[0]}y-(\\d+)$`), match => ({
            [item[1] + '-top']: `${match[1]}px`, [item[1] + '-bottom']: `${match[1]}px`
          })])
          return pre
        }, []),
        [/^fs-(\d+)$/, match => ({ 'font-size': `${match[1]}px` })],
        [/^fw-(\d+)$/, match => ({ 'font-weight': `${match[1]}00` })],
        [/^h-(\d+)$/, match => ({ 'height': `${match[1]}px` })],
        [/^w-(\d+)$/, match => ({ 'width': `${match[1]}px` })],
        [/^maxh-(\d+)$/, match => ({ 'max-height': `${match[1]}px` })],
        [/^maxw-(\d+)$/, match => ({ 'max-width': `${match[1]}px` })],
        [/^minh-(\d+)$/, match => ({ 'min-height': `${match[1]}px` })],
        [/^minw-(\d+)$/, match => ({ 'min-width': `${match[1]}px` })],

        [/^h-(\d+)%$/, match => ({ 'height': `${match[1]}% ` })],
        [/^w-(\d+)%$/, match => ({ 'width': `${match[1]}% ` })],
        [/^maxh-(\d+)%$/, match => ({ 'max-height': `${match[1]}%` })],
        [/^maxw-(\d+)%$/, match => ({ 'max-width': `${match[1]}%` })],
        [/^minh-(\d+)%$/, match => ({ 'min-height': `${match[1]}%` })],
        [/^minw-(\d+)%$/, match => ({ 'min-width': `${match[1]}%` })],
      ]
    })
  ],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
  server: {
    open: "/",
  }
})