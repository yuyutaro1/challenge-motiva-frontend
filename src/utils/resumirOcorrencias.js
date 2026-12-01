export function resumirOcorrencias(ocorrencias) {
  const contagem = {};

  for (const o of ocorrencias) {
    contagem[o.tipo] = (contagem[o.tipo] || 0) + 1;
  }

  const alta = ocorrencias.filter(
    o => o.gravidade === 'alta'
  ).length;

  const gravesPendentes = ocorrencias.filter(
    o => o.gravidade === 'alta' && o.status !== 'resolvida'
  ).length;

  const tipos = Object.entries(contagem);
  const maximo = Math.max(0, ...Object.values(contagem));

  const frequentes = tipos
    .filter(([tipo, total]) => total === maximo)
    .map(([tipo]) => tipo);

  return {
    total: ocorrencias.length,
    alta,
    frequente: frequentes.length > 1
      ? 'Empate: ' + frequentes.join(', ')
      : frequentes[0] || '—',
    alerta: gravesPendentes >= 2
  };
}
