export class ChatView {
  constructor(elementos, viewModel) {
    this.el = elementos;
    this.viewModel = viewModel;

    this.el.form.addEventListener("submit", (evento) => {
      evento.preventDefault();
      const texto = this.el.campo.value;
      this.el.campo.value = "";
      this.viewModel.enviar(texto);
    });

    this.el.sugestoes.addEventListener("click", (evento) => {
      const chip = evento.target.closest("[data-pergunta]");
      if (chip) this.viewModel.enviar(chip.dataset.pergunta);
    });

    this.viewModel.inscrever((estado) => this.render(estado));
  }

  #criarBalao(mensagem) {
    const item = document.createElement("li");
    item.className = `balao balao--${mensagem.role}`;

    const texto = document.createElement("p");
    texto.textContent = mensagem.text; // textContent (nunca innerHTML): evita injeção de HTML
    item.append(texto);

    if (mensagem.whatsappUrl) {
      const botao = document.createElement("a");
      botao.className = "botao-whatsapp";
      botao.href = mensagem.whatsappUrl;
      botao.target = "_blank";
      botao.rel = "noopener";
      botao.textContent = "💬 Continuar no WhatsApp";
      item.append(botao);
    }

    return item;
  }

  #criarDigitando() {
    const item = document.createElement("li");
    item.className = "balao balao--assistant";
    item.setAttribute("aria-label", "Mr Robot está digitando");

    const pontos = document.createElement("span");
    pontos.className = "digitando";
    pontos.append(...[1, 2, 3].map(() => document.createElement("span")));
    item.append(pontos);

    return item;
  }

  #criarErro(texto) {
    const item = document.createElement("li");
    item.className = "balao balao--erro";
    item.textContent = texto;
    return item;
  }

  render(estado) {
    const itens = estado.mensagens.map((m) => this.#criarBalao(m));
    if (estado.carregando) itens.push(this.#criarDigitando());
    if (estado.erro) itens.push(this.#criarErro(estado.erro));
    this.el.lista.replaceChildren(...itens);

    this.el.sugestoes.hidden = !estado.mostrarSugestoes;
    this.el.avisoDemo.hidden = !estado.modoDemo;
    this.el.campo.disabled = estado.carregando;
    this.el.botaoEnviar.disabled = estado.carregando;

    if (this.estavaCarregando && !estado.carregando) this.el.campo.focus({ preventScroll: true });
    this.estavaCarregando = estado.carregando;
    this.el.lista.scrollTop = this.el.lista.scrollHeight;
  }
}
