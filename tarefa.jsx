function Tarefa({ tarefa, alternarTarefa, excluirTarefa }) {

    return (
        <div className="flex flex-wrap items-center justify-between
                        gap-4 border rounded-lg p-4">

            <div className="flex items-center gap-3">

                <input
                    type="checkbox"
                    aria-label={`Concluir ${tarefa.titulo}`}
                    checked={tarefa.concluida}
                    onChange={() => alternarTarefa(tarefa.id)}
                    className="w-5 h-5 accent-indigo-600"
                />

                <div>

                    <h3 className={`font-medium
                        ${tarefa.concluida
                            ? "line-through text-gray-400"
                            : "text-gray-800"
                        }`}
                    >
                        {tarefa.titulo}
                    </h3>

                    <span className={`inline-block mt-2 px-3 py-1
                        rounded-full text-xs font-medium
                        ${tarefa.concluida
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                    >
                        {tarefa.concluida
                            ? "Concluída"
                            : "Pendente"
                        }
                    </span>

                </div>

            </div>

            <button
                onClick={() => excluirTarefa(tarefa.id)}
                className="bg-red-100 hover:bg-red-200
                           text-red-700 px-4 py-2 rounded-lg"
            >
                Excluir
            </button>

        </div>
    );
}

export default Tarefa;