import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";
import reactPlugin from "eslint-plugin-react";
import { rules } from "@eslint/js/src/configs/eslint-all";

/** @type {import('eslint').Linter.Config[]} */
export default [
    js.configs.recommended, {
        ...reactPlugin.configs.recommended,
        settings: {
            react: {
                version: "detect"
            }
        }
    },

    reactPlugin.configs.flat["jsx-runtime"],
    {
        files: ["**/*.js", "**/*.jsx"],
        languageOptions: {
            globals: { ...globals.browser, ...globals.node },
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },
        },
        rules: {
            "react/no-uescaped-entities": "off",//to allow < and > in jsx
            "react/prop-types": "off",//to allow not defining prop types for components
        }
    },
    prettier,//Always on last to override other rules
];