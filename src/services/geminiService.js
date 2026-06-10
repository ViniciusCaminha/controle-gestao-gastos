import { formatarMoeda } from "../utils/formatadores";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_MODEL = import.meta.env.VITE_GEMINI_MODEL || "gemini-flash-lite-latest";

function resumoLocal(movimentacoes) {
  const saidas = movimentacoes.filter((m) => m.tipo === "Saída");
  const totalSaidas = saidas.reduce(
    (total, item) => total + Number(item.valor),
    0,
  );
  const mediaGastos = saidas.length ? totalSaidas / saidas.length : 0;
  const projecaoMensal = totalSaidas * 4;

  return `Com base nos dados atuais, a média por gasto é ${formatarMoeda(mediaGastos)}. Se o ritmo desta semana continuar, a projeção aproximada de custos para o próximo mês é ${formatarMoeda(projecaoMensal)}.`;
}

export async function gerarProjecaoCustos(movimentacoes) {
  if (!movimentacoes.length) {
    return "Ainda não há movimentações suficientes para projetar custos.";
  }

  if (!GEMINI_API_KEY) {
    return resumoLocal(movimentacoes);
  }

  const prompt = `
Analise as movimentações financeiras de uma barraca de feira e gere uma projeção breve de custos para o próximo mês.
Use linguagem simples, cite riscos e uma recomendação prática.
Dados: ${JSON.stringify(movimentacoes)}
`;

  const resposta = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    },
  );

  if (!resposta.ok) {
    return resumoLocal(movimentacoes);
  }

  const dados = await resposta.json();
  return (
    dados.candidates?.[0]?.content?.parts?.[0]?.text ||
    resumoLocal(movimentacoes)
  );
}
