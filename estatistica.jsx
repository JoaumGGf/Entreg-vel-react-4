function Estatisticas({ total, pendentes, concluidas }) {

    const progresso = total === 0
        ? 0
        : Math.round((concluidas / total) * 100);

    return (
        <section className="space-y-4">

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                <div className="bg-white p-5 rounded-xl shadow">

                    <p className="text-gray-500">
                        Total de tarefas
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                        {total}
                    </h2>

                </div>

                <div className="bg-yellow-50 p-5 rounded-xl shadow">

                    <p className="text-yellow-700">
                        Pendentes
                    </p>

                    <h2 className="text-3xl font-bold text-yellow-600 mt-2">
                        {pendentes}
                    </h2>

                </div>

                <div className="bg-green-50 p-5 rounded-xl shadow">

                    <p className="text-green-700">
                        Concluídas
                    </p>

                    <h2 className="text-3xl font-bold text-green-600 mt-2">
                        {concluidas}
                    </h2>

                </div>

            </div>

            <div className="bg-white p-5 rounded-xl shadow">

                <div className="flex justify-between mb-3">
                    <p className="font-medium">Progresso geral</p>
                    <p className="font-bold">{progresso}%</p>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-3">

                    <div
                        className="bg-indigo-600 h-3 rounded-full transition-all"
                        style={{ width: `${progresso}%` }}
                    />

                </div>

            </div>

        </section>
    );
}

export default Estatisticas;