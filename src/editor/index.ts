import * as Blockly from "blockly";
// @ts-ignore
import DarkTheme from "@blockly/theme-dark";
import { calciumGenerator } from "../generator";
import { CALCIUM_RENDERER_NAME } from "./calcium-renderer";
import { pythonCategories } from "./python-categories";

export class CalciumEditor {
  workspace: Blockly.Workspace;
  generator: Blockly.Generator;

  constructor(workspace: Blockly.Workspace, generator?: Blockly.Generator) {
    this.workspace = workspace;
    // @ts-ignore
    this.generator = generator ?? calciumGenerator;
  }

  get code(): string {
    return this.generator.workspaceToCode(this.workspace);
  }
}

export type InjectOptions = {
  renderer?: string;
  sounds?: boolean;
  theme?: any;
  toolbox?: Blockly.utils.toolbox.ToolboxDefinition;
  zoom?: {
    startScale: number;
  };
  includesPythonCategories?: boolean;
};

export const buildEditor = ({
  parent,
  options,
  height,
  blocks,
}: {
  parent: HTMLElement;
  options?: InjectOptions;
  height?: string;
  blocks?: any;
}): CalciumEditor => {
  if (options?.includesPythonCategories !== false) {
    // Add Python categories to the toolbox. Include them by default.
    const baseToolbox = options?.toolbox;
    if (baseToolbox && typeof baseToolbox === "object" && "contents" in baseToolbox) {
      const toolboxInfo = baseToolbox as Blockly.utils.toolbox.ToolboxInfo;
      options = {
        ...options,
        toolbox: {
          ...toolboxInfo,
          contents: [...toolboxInfo.contents, ...pythonCategories],
        },
      };
    } else if (!baseToolbox) {
      options = {
        ...options,
        toolbox: {
          kind: "categoryToolbox",
          contents: pythonCategories,
        },
      };
    }
  }

  const table = document.createElement("table");
  table.style.width = "100%";
  table.style.height = height ?? "100%";

  const tbody = document.createElement("tbody");

  const tr = document.createElement("tr");
  tr.style.height = "100%";

  const blocklyArea = document.createElement("td");
  blocklyArea.style.height = "100%";

  const blocklyDiv = document.createElement("div");
  blocklyDiv.style.position = "absolute";

  blocklyArea.appendChild(blocklyDiv);
  tr.appendChild(blocklyArea);
  tbody.appendChild(tr);
  table.appendChild(tbody);
  parent.appendChild(table);

  const workspace = Blockly.inject(blocklyDiv, {
    renderer: options?.renderer ?? CALCIUM_RENDERER_NAME,
    sounds: options?.sounds ?? false,
    theme: options?.theme ?? DarkTheme,
    toolbox: options?.toolbox,
    zoom: options?.zoom ?? {
      startScale: 0.8,
    },
  });
  const onresize = function () {
    let element: HTMLElement = blocklyArea;
    let x = 0;
    let y = 0;
    while (true) {
      x += element.offsetLeft;
      y += element.offsetTop;
      const parent = element.offsetParent;
      if (!parent) break;
      element = parent as HTMLElement;
    }
    blocklyDiv.style.left = x + "px";
    blocklyDiv.style.top = y + "px";
    blocklyDiv.style.width = blocklyArea.offsetWidth + "px";
    blocklyDiv.style.height = blocklyArea.offsetHeight + "px";
    Blockly.svgResize(workspace);
  };
  window.addEventListener("resize", onresize, false);
  onresize();

  // Load blocks if provided
  if (blocks) {
    Blockly.serialization.workspaces.load(blocks, workspace);
  }

  return new CalciumEditor(workspace);
};
