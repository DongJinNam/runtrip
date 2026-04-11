import type { SearchBarProps } from "../../types/home";

export function SearchBar({
  placeholder,
  value,
  readOnly,
  onClick,
  onChange,
  onSubmit,
}: SearchBarProps) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit?.(value ?? "");
      }}
      style={styles.form}
    >
      <input
        type="text"
        placeholder={placeholder}
        value={value ?? ""}
        readOnly={readOnly}
        onClick={onClick}
        onChange={(event) => onChange?.(event.target.value)}
        style={styles.input}
      />
    </form>
  );
}

const styles: Record<string, React.CSSProperties> = {
  form: { width: "100%" },
  input: {
    width: "100%",
    borderRadius: 16,
    border: "1px solid #d0d7de",
    padding: "14px 16px",
    backgroundColor: "#ffffff",
    fontSize: 15,
  },
};
