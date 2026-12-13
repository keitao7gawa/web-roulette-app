import type { Option } from "../types/option";

export function shuffleOptions(optionsList: Option[]): Option[] {
  const validOptions = optionsList.filter(opt => opt.text.trim() !== "");
  const emptyOptions = optionsList.filter(opt => opt.text.trim() === "");
  if (validOptions.length <= 1) return optionsList.slice();

  const shuffled = [...validOptions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return [...shuffled, ...emptyOptions];
}

export interface ProcessedDisplay {
  processedOptions: string[];
  processedWeights: number[];
  processedColors: string[];
  // 各processed要素が元のoptionsList（有効配列）内のどのインデックス由来か
  processedSourceIndices: number[];
}

export function processForDisplay(optionsList: Option[], colorResolver: (_index: number) => string, noOptionsText: string = "オプションを入力してください"): ProcessedDisplay {
  const validOptions = optionsList.filter(opt => opt.text.trim() !== "");
  
  if (validOptions.length === 0) {
    return {
      processedOptions: [noOptionsText],
      processedWeights: [100],
      processedColors: [colorResolver(0)],
      processedSourceIndices: [0]
    };
  }

  // シンプルな処理：分割ロジックを削除
  const processedOptions = validOptions.map(opt => opt.text);
  const processedWeights = validOptions.map(opt => opt.weight);
  const processedColors = validOptions.map((_, index) => colorResolver(index));
  const processedSourceIndices = validOptions.map((_, index) => index);

  return {
    processedOptions,
    processedWeights,
    processedColors,
    processedSourceIndices
  };
}
