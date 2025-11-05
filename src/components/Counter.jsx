import { useState } from "react";

const Counter = () => {
    const [count, setCount] = useState(0);
    const [message, setMessage] = useState("Welcome Back Mr.Orpu");

    const handleIncreaseCount = () => {
        setCount((prev) => prev + 5);
    };
    const handleDecreaseCount = () => {
        setCount((prev) => prev - 5);
    };

    const handleChangeMessage = () => {
        if (message === "Welcome Back Mr.Orpu") {
            setMessage("Have a nice day!");
        } else {
            setMessage("Welcome Back Mr.Orpu");
        }
    };
    return (
        <div className="bg-rose-100 w-full p-6 sm:p-10 rounded-xl shadow-md flex flex-col text-center items-center">

          <div className="bg-rose-300 w-full sm:w-3/4 md:w-2/3 lg:w-1/2 xl:w-2/5 p-6 sm:p-8 md:p-10 rounded-2xl shadow-lg flex flex-col items-center text-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-5 text-indigo-500">
              Welcome to our Todos App
            </h2>
    
            <div>
              <p className="text-lg sm:text-xl mb-3 font-bold text-purple-500">
                Click The Button To Change The Count: {count}
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <button
                  className="add-btn bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-md transition duration-300"
                  onClick={handleIncreaseCount}
                >
                  Increment
                </button>
                <button
                  className="delete-btn bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-md transition duration-300"
                  onClick={handleDecreaseCount}
                >
                  Decrement
                </button>
              </div>
            </div>
    
            <div className="mt-7">
              <p className="text-lg sm:text-xl font-bold text-rose-500">{message}</p>
    
              <button
                className="edit-btn mt-5 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md transition duration-300"
                onClick={handleChangeMessage}
              >
                Click To Change
              </button>
            </div>
          </div>
        </div>
      );
};

export default Counter;
