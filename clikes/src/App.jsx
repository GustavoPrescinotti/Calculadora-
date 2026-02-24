import { useState } from "react";
import css from "./App.module.css";
import Resuldado from "./components/Resuldado/Resuldado.jsx";
import Input from "./components/Input/Input.jsx";
import Butao from "./components/Butao/Butao.jsx";

export default function App() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [imc, setImc] = useState(0);

  function calcular() {
    const pesoNumero = Number(peso);
    const alturaNumero = Number(altura);



    setImc(pesoNumero / (alturaNumero * alturaNumero));
  }

  return (
    <div className={css.app}>
      <Resuldado value={imc} />
      <Input
        label={`Seu peso: ${peso || 0} kg`}
        placeholder="Digite seu peso (kg)"
        value={peso}
        onChange={setPeso}
      />
      <Input
        label={`Sua altura: ${altura || 0} m`}
        placeholder="Digite sua altura (m)"
        value={altura}
        onChange={setAltura}
      />
      <Butao onClick={calcular}>Calcular</Butao>

      {/* {imc > 0 && (<p>Seu IMC é: {imc}</p>)} */}

      {imc > 10 && imc < 18.5 && <p className={css.text}>Voce esta abaixo do peso</p>}
      {imc >= 18.5 && imc < 25 && <p className={css.text}>Voce esta com peso normal</p>}
      {imc >= 25 && imc < 30 && <p className={css.text}>Voce esta com sobrepeso</p>}
      {imc >= 30 && imc < 35 && <p className={css.text}>Voce esta com obesidade grau 1</p>}
      {imc >= 35 && imc < 40 && <p className={css.text}>Voce esta com obesidade grau 2</p>}
      {imc >= 40 && <p className={css.text}>Voce esta com obesidade grau 3</p>}
      {imc <= 10 && imc > 0 && <p className={css.text}>Valor de IMC inválido</p>}

      
    </div>
  );
}
