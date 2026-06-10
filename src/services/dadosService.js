const API_URL = import.meta.env.VITE_API_URL;
const FIREBASE_PROJECT_ID = import.meta.env.VITE_FIREBASE_PROJECT_ID;
const FIREBASE_API_KEY = import.meta.env.VITE_FIREBASE_API_KEY;
const DATA_SOURCE =
  import.meta.env.VITE_DATA_SOURCE ||
  (API_URL ? "backend" : FIREBASE_PROJECT_ID && FIREBASE_API_KEY ? "firebase" : "memory");

const memoria = globalThis.__controleGestaoMemoria || {
  usuarios: [],
  estoque: [],
  movimentacoes: [],
};

globalThis.__controleGestaoMemoria = memoria;

function garantirId(item) {
  return {
    ...item,
    id: item.id || Date.now(),
  };
}

async function requestBackend(caminho, opcoes = {}) {
  const resposta = await fetch(`${API_URL}${caminho}`, {
    headers: {
      "Content-Type": "application/json",
      ...opcoes.headers,
    },
    ...opcoes,
  });

  if (!resposta.ok) {
    throw new Error("Nao foi possivel acessar o backend.");
  }

  if (resposta.status === 204) return null;
  return resposta.json();
}

function firebaseUrl(colecao, id = "") {
  const base = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/${colecao}`;
  return `${base}${id ? `/${encodeURIComponent(id)}` : ""}?key=${FIREBASE_API_KEY}`;
}

function paraFirestore(item) {
  return {
    fields: {
      dados: {
        stringValue: JSON.stringify(item),
      },
    },
  };
}

function deFirestore(documento) {
  const dados = documento.fields?.dados?.stringValue;
  const id = documento.name?.split("/").pop();
  return dados ? { id, ...JSON.parse(dados) } : { id };
}

async function listarFirebase(colecao) {
  const resposta = await fetch(firebaseUrl(colecao));

  if (!resposta.ok) {
    throw new Error("Nao foi possivel acessar o Firebase.");
  }

  const dados = await resposta.json();
  return (dados.documents || []).map(deFirestore);
}

async function salvarFirebase(colecao, item) {
  const itemComId = garantirId(item);
  const resposta = await fetch(firebaseUrl(colecao, itemComId.id), {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(paraFirestore(itemComId)),
  });

  if (!resposta.ok) {
    throw new Error("Nao foi possivel salvar no Firebase.");
  }

  return itemComId;
}

export async function listar(colecao) {
  if (DATA_SOURCE === "backend") {
    return requestBackend(`/${colecao}`);
  }

  if (DATA_SOURCE === "firebase") {
    return listarFirebase(colecao);
  }

  return memoria[colecao] || [];
}

export async function criar(colecao, item) {
  const itemComId = garantirId(item);

  if (DATA_SOURCE === "backend") {
    return requestBackend(`/${colecao}`, {
      method: "POST",
      body: JSON.stringify(itemComId),
    });
  }

  if (DATA_SOURCE === "firebase") {
    return salvarFirebase(colecao, itemComId);
  }

  memoria[colecao] = [...(memoria[colecao] || []), itemComId];
  return itemComId;
}

export async function atualizar(colecao, id, item) {
  if (DATA_SOURCE === "backend") {
    return requestBackend(`/${colecao}/${id}`, {
      method: "PUT",
      body: JSON.stringify(item),
    });
  }

  if (DATA_SOURCE === "firebase") {
    return salvarFirebase(colecao, { ...item, id });
  }

  memoria[colecao] = (memoria[colecao] || []).map((registro) =>
    String(registro.id) === String(id) ? { ...item, id } : registro
  );

  return { ...item, id };
}

export async function remover(colecao, id) {
  if (DATA_SOURCE === "backend") {
    return requestBackend(`/${colecao}/${id}`, {
      method: "DELETE",
    });
  }

  if (DATA_SOURCE === "firebase") {
    const resposta = await fetch(firebaseUrl(colecao, id), {
      method: "DELETE",
    });

    if (!resposta.ok) {
      throw new Error("Nao foi possivel remover do Firebase.");
    }

    return null;
  }

  memoria[colecao] = (memoria[colecao] || []).filter(
    (registro) => String(registro.id) !== String(id)
  );

  return null;
}

export async function substituirColecao(colecao, itens) {
  await Promise.all(itens.map((item) => atualizar(colecao, item.id, item)));
  return itens;
}
