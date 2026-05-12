export default function NavBar() {
    return(
        <div className="bg [#8bb8e8] h-16 flex items-center justify-betwen px-8">
            <h1 className="text-2xl">Instituto ITR</h1>

            <div className="flex gap-8 text-sm">
                <button>Evaluaciones</button>
                <button>Materias</button>
                <button>Profesores</button>
                <button>Estudiantes</button>
            </div>
        </div>
    );
}
