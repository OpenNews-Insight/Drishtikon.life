import React, { FC, useMemo } from "react";
import {
  Listbox,
  ListboxButton,
  ListboxOptions,
  ListboxOption,
} from "@headlessui/react";
import { Sidebar, Maximize, Move, X, ChevronDown, Check } from "lucide-react";
import { cn } from "@/utils";
import { PanelMode, PanelModeSelectProps } from "@/types";

const PanelModeSelect: FC<PanelModeSelectProps> = ({
  panelMode,
  setPanelMode,
}) => {
  const panelModes: PanelMode[] = useMemo(
    () => [
      { value: "docked", label: "Docked", icon: <Sidebar size={20} /> },
      {
        value: "fullscreen",
        label: "Full Screen",
        icon: <Maximize size={20} />,
      },
      { value: "floating", label: "Floating", icon: <Move size={20} /> },
      { value: "closed", label: "Close", icon: <X size={20} /> },
    ],
    []
  );

  const selected = useMemo(
    () => panelModes.find((mode) => mode.value === panelMode),
    [panelMode]
  );
  return (
    <Listbox value={panelMode} onChange={setPanelMode}>
      <div className="relative w-40">
        <ListboxButton className="flex items-center justify-between w-full border border-foreground bg-background text-base p-2 text-foreground rounded-sm">
          <div className="flex items-center space-x-1 font-semibold">
            {selected?.icon}
            <p className="leading-6">{selected?.label}</p>
          </div>
          <ChevronDown className="w-4 h-4 ml-2" />
        </ListboxButton>

        <ListboxOptions className="absolute mt-1 max-h-60 w-full overflow-auto rounded-sm bg-background border border-foreground py-1 text-foreground shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm z-50">
          {panelModes.map((mode) => (
            <ListboxOption
              key={mode.value}
              value={mode.value}
              className={`relative cursor-pointer select-none p-2 flex items-center space-x-2 hover:bg-primary hover:text-white`}
            >
              {({ selected }) => (
                <div
                  className={cn(
                    "flex items-center justify-between w-full hover:font-medium",
                    selected && "font-semibold"
                  )}
                >
                  <div className="flex items-center space-x-2 truncate">
                    {mode.icon}
                    <p className="truncate">{mode.label}</p>
                  </div>
                  {selected && <Check size={16} />}
                </div>
              )}
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
    </Listbox>
  );
};

export default PanelModeSelect;
