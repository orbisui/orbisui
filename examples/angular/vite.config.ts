import angular from "@analogjs/vite-plugin-angular"
import linker from "@angular/compiler-cli/linker/babel"
import { transformAsync } from "@babel/core"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig, type Plugin } from "vite"

/**
 * @ui-sdk/angular ships partially compiled directives in dist/*.js. Analog only runs Angular's
 * linker on Angular Package Format paths (fesm2022), so link ui-sdk's files here too.
 */
function linkUiSdkAngular(): Plugin {
  return {
    name: "link-ui-sdk-angular",
    enforce: "pre",
    transform: {
      filter: { id: /@ui-sdk[/+]angular.*\.js(?:\?|$)/ },
      async handler(code, id) {
        if (!code.includes("ɵɵngDeclare")) return null
        const result = await transformAsync(code, {
          filename: id.split("?")[0],
          configFile: false,
          babelrc: false,
          compact: false,
          sourceMaps: false,
          plugins: [linker],
        })
        return result?.code ? { code: result.code, map: null } : null
      },
    },
  }
}

export default defineConfig({
  plugins: [linkUiSdkAngular(), angular(), tailwindcss()],
  optimizeDeps: { exclude: ["@ui-sdk/angular"] },
})
