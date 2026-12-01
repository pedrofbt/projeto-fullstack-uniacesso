interface CampoTextoProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  erro?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  inputMode?: "numeric" | "text";
}

export function CampoTexto({
  label, name, type = "text", value, erro, onChange, onBlur, inputMode,
}: CampoTextoProps) {
  return (
    <div className="campo">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        inputMode={inputMode}
        onChange={onChange}
        onBlur={onBlur}
        className={erro ? "input input-erro" : "input"}
        aria-invalid={!!erro}
        aria-describedby={`${name}-erro`}
      />
      {erro && <p id={`${name}-erro`} className="msg-erro">{erro}</p>}
    </div>
  );
}