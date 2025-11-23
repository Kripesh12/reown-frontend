import { TextInput } from "@mantine/core";
import { FaSearch } from "react-icons/fa";

type SearchBarProps = {
  value?: string;
  onChange?: (v: string) => void;
  onSubmit?: (v: string) => void;
};

export function SearchBar({ value, onChange, onSubmit }: SearchBarProps) {
  return (
    <TextInput
      placeholder="Search used items..."
      leftSection={<FaSearch />}
      value={value}
      onChange={(e) => onChange?.(e.currentTarget.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") onSubmit?.((e.target as HTMLInputElement).value);
      }}
      size="md"
      radius="md"
      w="100%"
    />
  );
}
