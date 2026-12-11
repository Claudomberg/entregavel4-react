function Formulario({ tarefa, setTarefa, adicionar }) {
  function handleSubmit(event) {
    event.preventDefault();
    adicionar();
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-5">
      <input
        type="text"
        placeholder="Digite uma tarefa"
        value={tarefa}
        onChange={(event) => setTarefa(event.target.value)}
        className="border p-2 rounded"
      />

      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded"
      >
        Adicionar
      </button>
    </form>
  );
}

export default Formulario;