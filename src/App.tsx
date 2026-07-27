// Componente principal da aplicação.
// Estrutura o layout geral, renderizando as rotas
// e o rodapé em todas as páginas.

import { Router } from "./router";
import { Footer } from "./components/footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1">
        <Router />
      </div>

      <Footer />
    </div>
  );
}

export default App;