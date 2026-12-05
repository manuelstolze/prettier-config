# @manuelstolze/prettier-config

A shared [Prettier](https://prettier.io) config. It sets `printWidth` to 120; every other option uses Prettier's
default.

```json
{ "printWidth": 120 }
```

## Install

Install the config together with Prettier 3, which it needs as a peer dependency:

```bash
npm install --save-dev prettier @manuelstolze/prettier-config
```

## Use

Reference the config with the `prettier` key in your `package.json`:

```json
{
  "prettier": "@manuelstolze/prettier-config"
}
```

## Override options

To change options, create a `.prettierrc.mjs` in the root of your project instead of the `package.json` key, and
spread the config into it:

```javascript
import config from "@manuelstolze/prettier-config" with { type: "json" };

/** @type {import("prettier").Config} */
export default {
  ...config,
  // your overrides here, for example:
  semi: false,
};
```

## Migrating from 1.x

2.0.0 sets only `printWidth`. Options that 1.x set to Prettier's defaults (`singleQuote`, `jsxSingleQuote`,
`tabWidth`, `useTabs`, `semi`, `arrowParens`) format code the same way. Three options change:

| Option          | 1.x        | 2.0.0                  |
| --------------- | ---------- | ---------------------- |
| `printWidth`    | `100`      | `120`                  |
| `trailingComma` | `"none"`   | `"all"` (default)      |
| `proseWrap`     | `"always"` | `"preserve"` (default) |

After upgrading, run `npx prettier --write .` once and commit the result on its own. To keep the 1.x behaviour for
an option, set it in a `.prettierrc.mjs` as shown above.

The package also now declares `prettier` ^3 as a peer dependency and exports only the config through `exports`.
