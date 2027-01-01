import * as Blockly from "blockly";
import "./message";
import "./tooltip";
import * as Lang from "blockly/msg/en";
import type { LocalizedString } from "..";
import "../../generator/calcium";

// @ts-ignore
Blockly.setLocale(Lang);

export class EnUsLocalization implements LocalizedString {
  helpUrl = "https://0xcaf2.dev/docs/calcium-editor/";

  savedFile = "Saved file";
  noFiles = "No files saved.";

  run = "Run";
  stop = "Stop";

  input = "Input";
}

export function buildLocalization(): LocalizedString {
  return new EnUsLocalization();
}

export const toolbox: Blockly.utils.toolbox.ToolboxDefinition = {
  kind: "categoryToolbox",
  contents: [
    {
      kind: "category",
      name: "Core",
      contents: [
        {
          kind: "block",
          type: "calcium_variable",
        },
        {
          kind: "block",
          type: "calcium_number",
        },
        {
          kind: "block",
          type: "calcium_str",
          fields: {
            STR: "Hello, World.",
          },
        },
        {
          kind: "block",
          type: "calcium_arithmetic",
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
                  NUM: 1,
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "calcium_assignment",
          inputs: {
            REF: {
              shadow: {
                type: "calcium_variable",
                fields: {
                  NAME: "i",
                },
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
          type: "calcium_print",
        },
      ],
    },
    {
      kind: "category",
      name: "List",
      contents: [
        {
          kind: "block",
          type: "calcium_list",
        },
        {
          kind: "block",
          type: "calcium_subscript",
          inputs: {
            REF: {
              shadow: {
                type: "calcium_variable",
                fields: {
                  NAME: "my_list",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "calcium_slice",
        },
        {
          kind: "block",
          type: "calcium_call",
          extraState: {
            countOfArguments: 1,
          },
          inputs: {
            REF: {
              shadow: {
                type: "calcium_variable",
                fields: {
                  NAME: "len",
                },
              },
            },
            ARG0: {
              block: {
                type: "calcium_variable",
                fields: {
                  NAME: "my_list",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "calcium_expr_stmt",
          inputs: {
            CALL: {
              shadow: {
                type: "calcium_call",
                extraState: {
                  countOfArguments: 1,
                },
                inputs: {
                  REF: {
                    shadow: {
                      type: "calcium_attribute",
                      inputs: {
                        REF: {
                          shadow: {
                            type: "calcium_variable",
                            fields: {
                              NAME: "my_list",
                            },
                          },
                        },
                      },
                      fields: {
                        ATTR: "append",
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
      name: "Logic",
      contents: [
        {
          kind: "block",
          type: "calcium_relational",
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
                  NUM: 0,
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "calcium_logical",
        },
        {
          kind: "block",
          type: "calcium_not",
        },
        {
          kind: "block",
          type: "calcium_if",
          inputs: {
            IF0: {
              shadow: {
                type: "calcium_relational",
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
                        NUM: 0,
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
      name: "Loop",
      contents: [
        {
          kind: "block",
          type: "calcium_for",
          inputs: {
            VARS: {
              shadow: {
                type: "calcium_variable",
                fields: {
                  NAME: "i",
                },
              },
            },
            ITER: {
              shadow: {
                type: "calcium_call",
                extraState: {
                  countOfArguments: 1,
                },
                inputs: {
                  REF: {
                    shadow: {
                      type: "calcium_variable",
                      fields: {
                        NAME: "range",
                      },
                    },
                  },
                  ARG0: {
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
        {
          kind: "block",
          type: "calcium_while",
          inputs: {
            CONDITION: {
              shadow: {
                type: "calcium_relational",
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
        {
          kind: "block",
          type: "calcium_break_continue" /* dummy comment for newline */,
        },
      ],
    },
    {
      kind: "category",
      name: "Function",
      contents: [
        {
          kind: "block",
          type: "calcium_call",
          inputs: {
            REF: {
              shadow: {
                type: "calcium_variable",
                fields: {
                  NAME: "f",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "calcium_expr_stmt",
          inputs: {
            CALL: {
              shadow: {
                type: "calcium_call",
                inputs: {
                  REF: {
                    shadow: {
                      type: "calcium_variable",
                      fields: {
                        NAME: "f",
                      },
                    },
                  },
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "calcium_def",
        },
        {
          kind: "block",
          type: "calcium_return",
        },
      ],
    },
  ],
};
