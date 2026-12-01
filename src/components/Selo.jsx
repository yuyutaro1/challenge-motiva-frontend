export default function Selo({gravidade}){return <span className={'status '+({baixa:'status-normal',média:'status-atencao',alta:'status-critico'}[gravidade])}>{gravidade}</span>}
