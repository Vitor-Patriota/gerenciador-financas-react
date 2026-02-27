import { useMemo } from 'react';
import CategoriaCircle from './CategoriaCircle';

export default function Dashboard({ rendaTotal, gastoTotal, gastosPorCategoria }) {
  const circuloStyles = useMemo(() => {
    if (rendaTotal > 0 && gastoTotal > 0) {
      const grauEssencial = (gastosPorCategoria.essencial / gastoTotal) * 360;
      const grauOpcional = grauEssencial + (gastosPorCategoria.opcional / gastoTotal) * 360;

      return {
        background: `conic-gradient(
          var(--cor-essencial) 0deg ${grauEssencial}deg,
          var(--cor-opcional) ${grauEssencial}deg ${grauOpcional}deg,
          var(--cor-investimento) ${grauOpcional}deg 360deg
        )`
      };
    } else {
      return { background: 'conic-gradient(var(--cor-borda-cinza) 0% 100%)' };
    }
  }, [rendaTotal, gastoTotal, gastosPorCategoria]);

  const saldoRestante = rendaTotal - gastoTotal;

  const updateCircleProgress = (percentage) => {
    const progress = Math.min(100, Math.max(0, percentage));
    const fillDegree = (progress / 100) * 360;
    return {
      '--fill-percentage': `${fillDegree}deg`,
    };
  };

  const percentEssencial = rendaTotal > 0 ? (gastosPorCategoria.essencial / (rendaTotal * 0.5)) * 100 : 0;
  const percentOpcional = rendaTotal > 0 ? (gastosPorCategoria.opcional / (rendaTotal * 0.3)) * 100 : 0;
  const percentInvestimento = rendaTotal > 0 ? (gastosPorCategoria.investimento / (rendaTotal * 0.2)) * 100 : 0;

  return (
    <div className="orcamento-visual" id="orcamento-visual">
      <div
        className="balanco-circle"
        id="balanco-circle"
        style={circuloStyles}
      >
        <div className="balanco-circle-inner">
          <h2>Saldo Restante</h2>
          <span
            id="balanco-valor"
            className={saldoRestante >= 0 ? 'positivo' : 'negativo'}
          >
            R$ {saldoRestante.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="categorias-container">
        <CategoriaCircle
          categoria="Essenciais (50%)"
          gasto={gastosPorCategoria.essencial}
          meta={rendaTotal * 0.5}
          classe="essencial"
          style={updateCircleProgress(percentEssencial)}
        />
        <CategoriaCircle
          categoria="Opcionais (30%)"
          gasto={gastosPorCategoria.opcional}
          meta={rendaTotal * 0.3}
          classe="opcional"
          style={updateCircleProgress(percentOpcional)}
        />
        <CategoriaCircle
          categoria="Investimentos (20%)"
          gasto={gastosPorCategoria.investimento}
          meta={rendaTotal * 0.2}
          classe="investimento"
          style={updateCircleProgress(percentInvestimento)}
        />
      </div>
    </div>
  );
}
