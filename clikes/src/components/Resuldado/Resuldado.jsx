import css from "../../App.module.css";

export default function Resuldado({ value }) {
  return <p className={css.text}>Seu IMC e {value.toFixed(2)}</p>;
}
