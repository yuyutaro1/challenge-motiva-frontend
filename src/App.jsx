import { useState, useEffect } from 'react';
import Header from './components/Header';
import FormTrecho from './components/FormTrecho';
import ListaTrechos from './components/ListaTrechos';
import FormOcorrencia from './components/FormOcorrencia';
import ListaOcorrencias from './components/ListaOcorrencias';
import PainelTrecho from './components/PainelTrecho';
const CHAVE = 'motiva-campo-sprint2';
function carregar(){try{return JSON.parse(localStorage.getItem(CHAVE)) || {trechos:[],trechoAtualId:null,ocorrencias:[]};}catch{return {trechos:[],trechoAtualId:null,ocorrencias:[]};}}
export default function App(){
 const [dados,setDados]=useState(carregar);
 const {trechos,trechoAtualId,ocorrencias}=dados;
 const trecho=trechos.find(t=>t.id===trechoAtualId);
 const historico=ocorrencias.filter(o=>o.trechoId===trechoAtualId);
 useEffect(()=>{localStorage.setItem(CHAVE,JSON.stringify(dados));},[dados]);
 function cadastrarTrecho(t){const id=crypto.randomUUID();setDados(d=>({...d,trechos:[...d.trechos,{...t,id}],trechoAtualId:id}));}
 function cadastrarOcorrencia(o){setDados(d=>({...d,ocorrencias:[{...o,id:crypto.randomUUID(),trechoId:d.trechoAtualId,data:new Date().toISOString(),status:'aberta'},...d.ocorrencias]}));}
 function atualizarStatus(id,status){setDados(d=>({...d,ocorrencias:d.ocorrencias.map(o=>o.id===id?{...o,status}:o)}));}
 return <><Header titulo="Motiva Campo" subtitulo="Gestão de trechos e ocorrências"/><main className="workspace"><aside><FormTrecho onCadastrar={cadastrarTrecho}/><ListaTrechos trechos={trechos} atual={trechoAtualId} onSelecionar={id=>setDados(d=>({...d,trechoAtualId:id}))}/></aside><section>{trecho?<><h2>{trecho.nome} · km {trecho.inicio}–{trecho.fim}</h2><PainelTrecho ocorrencias={historico}/><FormOcorrencia onCadastrar={cadastrarOcorrencia}/><ListaOcorrencias key={trecho.id} ocorrencias={historico} onStatus={atualizarStatus}/></>:<div className="card"><h2>Bem-vindo ao Motiva Campo</h2><p>Cadastre ou selecione um trecho para começar.</p></div>}</section></main></>;
}
