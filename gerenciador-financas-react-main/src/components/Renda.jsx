import { useState } from 'react';

export default function Renda({ rendaTotal, onDefinirRenda, onResetar }) {
  const [renda, setRenda] = useState(rendaTotal);

  const handleDefinir = () => {
    const valor = parseFloat(renda);
    if (isNaN(valor) || valor <= 0) {
      alert('Por favor, insira um valor de renda válido.');
      return;
    }
    onDefinirRenda(valor);
  };

  return (
    <>
      <h2>Defina sua Renda Mensal</h2>
      <div className="renda-container">
        <input
          type="number"
          id="renda-mensal"
          placeholder="Digite sua renda total (ex: 3000)"
          value={renda}
          onChange={(e) => setRenda(e.target.value)}
        />
        <button onClick={handleDefinir}>Definir</button>
      </div>

      <div className="section-header">
        <h2>Meu Orçamento</h2>
        <button id="btn-resetar" onClick={onResetar}>
          Resetar Mês
        </button>
      </div>
    </>
  );
}
