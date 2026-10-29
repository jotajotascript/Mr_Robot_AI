import { ApiClient } from "./models/ApiClient.js";
import { ChatViewModel } from "./viewmodels/ChatViewModel.js";
import { ChatView } from "./views/ChatView.js";
import { LinksView } from "./views/LinksView.js";

// Liga as camadas: Model (ApiClient) - ViewModel - Views
const modoDemo = new URLSearchParams(location.search).has("demo");
const api = new ApiClient({ modoDemo });
const chatViewModel = new ChatViewModel(api);

const porId = (id) => document.getElementById(id);

new ChatView(
  {
    lista: porId("mensagens"),
    form: porId("form-chat"),
    campo: porId("campo-mensagem"),
    botaoEnviar: porId("botao-enviar"),
    sugestoes: porId("sugestoes"),
    avisoDemo: porId("aviso-demo"),
  },
  chatViewModel,
);

new LinksView(
  {
    links: document.querySelector(".links"),
    whatsapp: porId("link-whatsapp"),
    chat: porId("chat"),
  },
  chatViewModel,
  api,
);
