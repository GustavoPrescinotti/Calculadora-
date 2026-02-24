
import { useState } from "react";

export default function App() {
const [numero, setNumero] = useState(0);
const [nome, setNome] = useState("")
const [idade, setIdade] = useState(0);
function  adicionar(){
  setNumero(numero + 1);
}
function alterarNome(e){
  setNome(e.target.value);
}



return (
    <div >
      <p>Seu nome e {nome}</p>
      <input placeholder="Digitar seu nome" value={nome} onChange={alterarNome} />
      <p>Sua idade</p>
      <input placeholder="Digite sua idade" value={idade} onChange={(e) => setIdade(e.target.value)} />

      <p>contator: {numero}</p>
      <button onClick={adicionar}>Add +1</button>
      <button onClick={() => setNumero(numero - 1)}> menos um</button>
      <button onClick={() => setNumero(0)}>Resetar</button>
      <button onClick={() => setNumero(numero + 3000000)}>Adicionar 3000 mil</button>
      <button onClick={() => setNumero(numero + 1000)}>Adicionar 1000</button>
      <button onClick={() => setNumero(numero * 2)}>Dobrar o valor</button>
      <button onClick={() => setNumero(numero / 2)}>Dividir o valor</button>
      <button onClick={() => setNumero(numero ** 2)}>Elevar ao quadrado</button>
      <button onClick={() => setNumero(Math.sqrt(numero))}>raiz quadrada</button>
      <button onClick={() => setNumero(numero ** 3)}>Elevar ao cubo</button>
      <button onClick={() => setNome("")}>Limpar nome</button>
      <button onClick={() => setNumero(numero - 2000000)}>menos 2 milhao</button>
      <button onClick={() => setNumero(numero + (numero * 0.5))}>adicionar 50% do seu valor</button>
      <button onClick={() => setIdade(0)}>Limpar idade</button>
      <button onClick={() => setNumero(numero + (numero*0.2))}>adicionar 20% do seu valor</button>
      
    </div>
)
}