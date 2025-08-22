import TextNodeSetting from "./TextNodeSetting";

// SettingPanels: Maps each node type to its corresponding settings panel component.
// To add a new node type, simply import its settings component and add a new key-value pair here.

export const SettingPanels:Record<string,React.FC<any>>={
    textNode:TextNodeSetting
}