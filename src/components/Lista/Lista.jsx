function Lista({ tarefas, remover, concluir }) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-3">Tarefas</h2>

      {tarefas.length === 0 && (
        <p>Nenhuma tarefa cadastrada.</p>
      )}

      {tarefas.map((tarefa) => (
        <div
          key={tarefa.id}
          className="border p-3 rounded mb-2 flex items-center gap-3"
        >
          <input
            type="checkbox"
            checked={tarefa.concluida}
            onChange={() => concluir(tarefa.id)}
          />

          <p className={tarefa.concluida ? "line-through" : ""}>
            {tarefa.nome}
          </p>

          <button
            className="bg-red-500 text-white p-2 rounded ml-auto"
            onClick={() => remover(tarefa.id)}
          >
            Remover
          </button>
        </div>
      ))}
    </div>
  );
}

export default Lista;