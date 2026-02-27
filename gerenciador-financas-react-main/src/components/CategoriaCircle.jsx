export default function CategoriaCircle({
  categoria,
  gasto,
  meta,
  classe,
  style
}) {
  return (
    <div className={`categoria-circle ${classe}`} style={style}>
      <h4>{categoria}</h4>
      <p className="gasto">R$ {gasto?.toFixed(2) || '0.00'}</p>
      <p className="meta">Meta: R$ {meta?.toFixed(2) || '0.00'}</p>
    </div>
  );
}
