import Tarefa from "../Tarefa/Tarefa";

function Lista({ tarefas, alternarTarefa, excluirTarefa }) {

    return (
        <section className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-xl font-bold mb-4">
                Minhas tarefas
            </h2>

            {tarefas.length === 0 ? (

                <p className="text-gray-500 text-center py-6">
                    Nenhuma tarefa cadastrada.
                </p>

            ) : (

                <div className="space-y-3">

                    {tarefas.map(tarefa => (

                        <Tarefa
                            key={tarefa.id}
                            tarefa={tarefa}
                            alternarTarefa={alternarTarefa}
                            excluirTarefa={excluirTarefa}
                        />

                    ))}

                </div>

            )}

        </section>
    );
}

export default Lista;