import { useState, useEffect } from "react";
import Formulario from "./components/Formulario/Formulario";
import Lista from "./components/Lista/Lista";
import Timer from "./components/Timer/Timer";

function App() {
  const [tarefa, setTarefa] = useState("");
  const [tarefas, setTarefas] = useState([]);

  function adicionarTarefa() {
    if (tarefa.trim() === "") {
      return;
    }

    const novaTarefa = {
      id: crypto.randomUUID(),
      nome: tarefa.trim(),
      concluida: false
    };

    setTarefas(atual => [...atual, novaTarefa]);
    setTarefa("");
  }

  function removerTarefa(id) {
    setTarefas(atual =>
      atual.filter(item => item.id !== id)
    );
  }

  function concluirTarefa(id) {
    setTarefas(atual =>
      atual.map(item =>
        item.id === id
          ? { ...item, concluida: !item.concluida }
          : item
      )
    );
  }

  const pendentes = tarefas.filter(
    item => !item.concluida
  ).length;

  useEffect(() => {
    document.title = `${pendentes} tarefas pendentes`;
  }, [pendentes]);

  return (
    <main className="p-5">
      <h1 className="text-2xl font-bold mb-4">
        Gerenciador de Tarefas
      </h1>

      <Formulario
        tarefa={tarefa}
        setTarefa={setTarefa}
        adicionar={adicionarTarefa}
      />

      <Lista
        tarefas={tarefas}
        remover={removerTarefa}
        concluir={concluirTarefa}
      />

      <p className="mt-4 font-bold">
        Tarefas pendentes: {pendentes}
      </p>

      <Timer />
    </main>
  );
}

export default App;