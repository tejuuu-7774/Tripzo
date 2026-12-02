"use client";

import { Laptop, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const options = [
  { value: "light", label: "Daylight", icon: Sun },
  { value: "dark", label: "Midnight", icon: Moon },
  { value: "system", label: "System", icon: Laptop },
];

export function ThemeSwitcher() {
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  const { theme, setTheme } = useTheme();
  if (!mounted) return <div className="theme-placeholder" aria-hidden="true" />;

  return (
    <div className="theme-switcher" aria-label="Choose appearance">
      {options.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          className={theme === value ? "active" : ""}
          onClick={() => setTheme(value)}
          aria-label={label}
          title={label}
        >
          <Icon size={16} />
        </button>
      ))}
    </div>
  );
}
