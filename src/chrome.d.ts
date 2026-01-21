// Chrome Extension API 类型声明补充
declare namespace chrome {
  export namespace sidePanel {
    export function open(options: { tabId: number }): Promise<void>;
  }
}
