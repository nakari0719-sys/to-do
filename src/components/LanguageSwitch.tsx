import * as ToggleGroup from "@radix-ui/react-toggle-group";
import type { Language } from "../i18n/messages";

type Props = {
  language: Language;
  onChange: (language: Language) => void;
};

export const LanguageSwitch = ({ language, onChange }: Props) => {
  return (
    <ToggleGroup.Root
      type="single"
      value={language}
      aria-label="Language"
      onValueChange={(value) => {
        if (value === "ja" || value === "en") onChange(value);
      }}
      className="flex shrink-0 rounded-xl border border-slate-200 bg-white p-1 shadow-sm"
    >
      {(["ja", "en"] as const).map((value) => (
        <ToggleGroup.Item
          key={value}
          value={value}
          className="rounded-lg px-3 py-2 text-sm font-bold text-slate-500 uppercase outline-none hover:text-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-500 data-[state=on]:bg-indigo-600 data-[state=on]:text-white"
        >
          {value}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
};
