const Evaluacion =(
    {
        titulo:"Salomon",
        materia: "matematica",
        descripion: "Las medidas de un salmon de angulo",
        fecha: "12-05-2026",
        prioridad: "baja",
        estado: true,
    }
);

export default function Evaluaciontabla() {
    return(
        <table className="w-full berder-collapse">
            <thead>
                <tr className="border-b">
                    <th className="text-left px-3">Titulo</th>
                    <th className="text-left px-3">Materia</th>
                    <th className="text-left px-3">Descripcion</th>
                    <th className="text-left px-3">Fecha</th>
                    <th className="text-left px-3">Prioridad</th>
                    <th className="text-left px-3">Estado</th>
                </tr>
            </thead>
            <tbody>
                {Evaluacion.map(item,index) =>(

                );
                }
            </tbody>
        </table>
    )
}