/** CSS rules for packages/orbisui/src. Biome formats; Stylelint enforces house rules. */
export default {
  extends: ["stylelint-config-standard"],
  rules: {
    "at-rule-no-unknown": [true, { ignoreAtRules: ["define-theme", "define-style"] }],
    // Colors come from tokens: no hex or named colors in component CSS.
    "color-no-hex": true,
    "color-named": "never",
    // Logical properties keep RTL working.
    "property-disallowed-list": [
      ["margin-left", "margin-right", "padding-left", "padding-right", "left", "right"],
      { message: "Use logical properties (margin-inline-*, inset-inline-*, ...) so RTL works." },
    ],
    "declaration-property-value-disallowed-list": [
      { "text-align": ["left", "right"] },
      { message: "Use text-align: start or end so RTL works." },
    ],
    "selector-max-id": 0,
    "selector-class-pattern": null,
    "custom-property-pattern": null,
    "no-descending-specificity": null,
    "declaration-no-important": null,
    "custom-property-empty-line-before": null,
    "declaration-empty-line-before": null,
    "value-keyword-case": ["lower", { ignoreKeywords: ["ButtonText", "FieldText", "CanvasText"] }],
    "import-notation": null,
    // Keep shadcn/ui's oklch notation so its themes paste in unchanged.
    "lightness-notation": null,
    "hue-degree-notation": null,
    "alpha-value-notation": null,
    "color-function-alias-notation": null,
  },
}
