import Counter from "./components/Counter";
import Todos from "./components/Todos";

const App = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 to-purple-100 flex flex-col items-center p-6 space-y-12">
            {/* Counter Section */}
            <div className="w-full sm:w-4/5 md:w-3/4 lg:w-2/3">
                <Counter />
            </div>

            {/* Todos Section */}
            <div className="w-full sm:w-4/5 md:w-3/4 lg:w-2/3">
                <Todos />
            </div>
        </div>
    );
};

export default App;
