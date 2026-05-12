import NavBar from "../components/Nav";

export default function Evaluacionpage(){
    <div className="min-h-screen b [#f5f5f5]">
        <Navbar/>
        <div className="flex-gap-6 p-10">
            <div className="flex-1 bg white p-6 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-semibold">Evaluacion</h1>
                    <div className="flex gap-4">
                        <input type="text" 
                        placeholder="Bucar"
                        className="border px-4 py-2 w-72 bg-gray-100"/>
                        <button className="bg-gray-200 px-8 py-2">
                            Agregar
                        </button>
                    </div>
                </div>
                <Evaluationtable/>
            </div>
        </div>
    </div>
}