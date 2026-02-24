import css from "../../App.module.css";

export default function Input({ label, placeholder, value, onChange }) {
  return (
    <>
      <p className={css.text}>{label}</p>
      <input
        className={css.input}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </>
  );
}
