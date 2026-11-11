import { ChatMessage } from "../models/ChatMessage.js";

const SAUDACAO = "E aí! Eu sou o Mr Robot, assistente da StreetFeet 🤖 Tá procurando algum tênis?";
const MAX_CARACTERES = 500;
const MAX_HISTORICO = 20;
const CHAVE_SESSAO = "streetfeet-sessao";

function obterSessaoId() {
  try {
    let id = localStorage.getItem(CHAVE_SESSAO);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(CHAVE_SESSAO, id);
    }
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

export class ChatViewModel {
  #ouvintes = new Set();

  constructor(apiClient) {
    this.api = apiClient;
    this.sessaoId = obterSessaoId();
    this.mensagens = [new ChatMessage("assistant", SAUDACAO, { local: true })];
    this.carregando = false;
    this.erro = null;
  }

  get estado() {
    return {
      mensagens: this.mensagens,
      carregando: this.carregando,
      erro: this.erro,
      mostrarSugestoes: !this.mensagens.some((m) => m.role === "user"),
      modoDemo: this.api.modoDemo,
    };
  }

  inscrever(callback) {
    this.#ouvintes.add(callback);
    callback(this.estado);
    return () => this.#ouvintes.delete(callback);
  }

  #notificar() {
    for (const callback of this.#ouvintes) callback(this.estado);
  }

  #historicoParaApi() {
    return this.mensagens
      .filter((m) => !m.local)
      .slice(-MAX_HISTORICO)
      .map((m) => ({ role: m.role, content: m.text }));
  }

  async enviar(texto) {
    const mensagem = String(texto ?? "").trim();
    if (!mensagem || this.carregando) return;

    if (mensagem.length > MAX_CARACTERES) {
      this.erro = `Sua mensagem passou de ${MAX_CARACTERES} caracteres. Tenta resumir?`;
      this.#notificar();
      return;
    }

    this.mensagens.push(new ChatMessage("user", mensagem));
    this.carregando = true;
    this.erro = null;
    this.#notificar();

    try {
      const resposta = await this.api.enviar(this.sessaoId, this.#historicoParaApi());
      this.mensagens.push(new ChatMessage("assistant", resposta.texto, { whatsappUrl: resposta.whatsappUrl }));
    } catch (erro) {
      this.erro = erro.message;
    } finally {
      this.carregando = false;
      this.#notificar();
    }
  }
}
