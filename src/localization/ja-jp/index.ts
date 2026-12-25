import * as Blockly from "blockly"
import "./message"
import "./tooltip"
import * as Lang from "blockly/msg/ja"
import type { LocalizedString } from ".."
import "../../block/pseudo"
import "../../generator/calcium"
import "../../generator/pseudo"

// @ts-ignore
Blockly.setLocale(Lang)

export class JaJpLocalization implements LocalizedString {
  helpUrl = "https://0xcaf2.dev/docs/calcium-editor/ja/"

  savedFile = "保存ファイル"
  noFiles = "保存されたファイルはありません。"

  run = "実行する"
  stop = "実行を終了する"

  input = "入力する"
}

export function buildLocalization() {
  return new JaJpLocalization()
}

export const toolbox: Blockly.utils.toolbox.ToolboxDefinition = {
  kind: "categoryToolbox",
  contents: [
    {
      kind: "category",
      name: "基本",
      contents: [
        {
          kind: "block",
          type: "pseudo_variable",
        },
        {
          kind: "block",
          type: "pseudo_number",
        },
        {
          kind: "block",
          type: "pseudo_str",
          fields: {
            STR: "こんにちは",
          },
        },
        {
          kind: "block",
          type: "pseudo_assignment",
          inputs: {
            REF: {
              shadow: {
                type: "pseudo_variable",
              },
            },
            VALUE: {
              shadow: {
                type: "calcium_number",
              },
            },
          },
        },
        {
          kind: "block",
          type: "pseudo_print",
        },
      ],
    },
    {
      kind: "category",
      name: "演算",
      contents: [
        {
          kind: "block",
          type: "pseudo_arithmetic",
          inputs: {
            LEFT: {
              shadow: {
                type: "pseudo_variable",
              },
            },
            RIGHT: {
              shadow: {
                type: "calcium_number",
                fields: {
                  NUM: 1,
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "pseudo_relational",
          inputs: {
            LEFT: {
              shadow: {
                type: "pseudo_variable",
              },
            },
            RIGHT: {
              shadow: {
                type: "calcium_number",
              },
            },
          },
        },
      ],
    },
    {
      kind: "category",
      name: "配列",
      contents: [
        {
          kind: "block",
          type: "pseudo_array",
          inputs: {
            REF: {
              shadow: {
                type: "calcium_variable",
                fields: {
                  NAME: "Hairetsu",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "pseudo_array_slice",
          inputs: {
            REF: {
              shadow: {
                type: "calcium_variable",
                fields: {
                  NAME: "Hairetsu",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "pseudo_assign_array",
          inputs: {
            REF: {
              shadow: {
                type: "calcium_variable",
                fields: {
                  NAME: "Hairetsu",
                },
              },
            },
            ITEM0: {
              block: {
                type: "calcium_number",
                fields: {
                  NUM: 0,
                },
              },
            },
            ITEM1: {
              block: {
                type: "calcium_number",
                fields: {
                  NUM: 1,
                },
              },
            },
            ITEM2: {
              block: {
                type: "calcium_number",
                fields: {
                  NUM: 2,
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "pseudo_assign_zero",
          inputs: {
            REF: {
              shadow: {
                type: "calcium_variable",
                fields: {
                  NAME: "Hairetsu",
                },
              },
            },
          },
        },
      ],
    },
    {
      kind: "category",
      name: "条件分岐",
      contents: [
        {
          kind: "block",
          type: "pseudo_logical",
        },
        {
          kind: "block",
          type: "pseudo_not",
        },
        {
          kind: "block",
          type: "pseudo_if",
          inputs: {
            IF0: {
              shadow: {
                type: "pseudo_relational",
                inputs: {
                  LEFT: {
                    shadow: {
                      type: "calcium_variable",
                      fields: {
                        NAME: "i",
                      },
                    },
                  },
                  RIGHT: {
                    shadow: {
                      type: "calcium_number",
                    },
                  },
                },
              },
            },
          },
        },
      ],
    },
    {
      kind: "category",
      name: "繰り返し",
      contents: [
        {
          kind: "block",
          type: "pseudo_for_increment",
          inputs: {
            VAR: {
              shadow: {
                type: "pseudo_variable",
                fields: {
                  NAME: "i",
                },
              },
            },
            START: {
              shadow: {
                type: "calcium_number",
                fields: {
                  NUM: 0,
                },
              },
            },
            STOP: {
              shadow: {
                type: "calcium_number",
                fields: {
                  NUM: 9,
                },
              },
            },
            STEP: {
              shadow: {
                type: "calcium_number",
                fields: {
                  NUM: 1,
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "pseudo_for_decrement",
          inputs: {
            VAR: {
              shadow: {
                type: "pseudo_variable",
                fields: {
                  NAME: "i",
                },
              },
            },
            START: {
              shadow: {
                type: "calcium_number",
                fields: {
                  NUM: 9,
                },
              },
            },
            STOP: {
              shadow: {
                type: "calcium_number",
                fields: {
                  NUM: 0,
                },
              },
            },
            STEP: {
              shadow: {
                type: "calcium_number",
                fields: {
                  NUM: 1,
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "pseudo_while",
          inputs: {
            CONDITION: {
              shadow: {
                type: "pseudo_relational",
                fields: {
                  OP: "<",
                },
                inputs: {
                  LEFT: {
                    shadow: {
                      type: "calcium_variable",
                      fields: {
                        NAME: "i",
                      },
                    },
                  },
                  RIGHT: {
                    shadow: {
                      type: "calcium_number",
                      fields: {
                        NUM: 10,
                      },
                    },
                  },
                },
              },
            },
          },
        },
      ],
    },
    {
      kind: "category",
      name: "関数",
      contents: [
        {
          kind: "block",
          type: "pseudo_len",
          inputs: {
            ARRAY: {
              shadow: {
                type: "calcium_variable",
                fields: {
                  NAME: "Hairetsu",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "pseudo_int",
          inputs: {
            INT: {
              shadow: {
                type: "pseudo_variable",
                fields: {
                  NAME: "Moji",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "pseudo_random",
        },
      ],
    },
    {
      kind: "category",
      name: "入力",
      contents: [
        {
          kind: "block",
          type: "pseudo_input_int",
          inputs: {
            REF: {
              shadow: {
                type: "calcium_variable",
                fields: {
                  NAME: "Kazu",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "pseudo_input_str",
          inputs: {
            REF: {
              shadow: {
                type: "calcium_variable",
                fields: {
                  NAME: "Moji",
                },
              },
            },
          },
        },
      ],
    },
  ],
}
