import { useState } from "react";
export default function App() {
  const [color, setColor] = useState({
    color: "#000000",
    type: "Hex Color"
  });

  const createHexColor = () => {
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
    setColor({
      color: `#${randomColor}`,
      type: "Hex Color"
    });
  };
  const createRGBColor = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    setColor({
      color: `rgb(${r}, ${g}, ${b})`,
      type: "RGB Color"
    });
  };
  const createRandomColor = () => {
    const coinFlip = Math.random() < 0.5;
    if(coinFlip) {
      createHexColor();
    } else {
      createRGBColor();
    }
  };

  return (
    <div className="min-h-screen p-6 flex flex-col items-center" style={{backgroundColor: color.color}}>
      <div className="flex flex-row justify-center items-center gap-6">
        <button className="btn-lg bg-blue-400 p-6 rounded-3xl font-bold shadow-lg hover:bg-blue-300 hover:cursor-pointer" onClick={createHexColor}>Create Hex Color</button>
        <button className="btn-lg bg-green-400 p-6 rounded-3xl font-bold shadow-lg hover:bg-green-300 hover:cursor-pointer" onClick={createRGBColor}>Create RGB Color</button>
        <button className="btn-lg bg-purple-400 p-6 rounded-3xl font-bold shadow-lg hover:bg-purple-300 hover:cursor-pointer" onClick={createRandomColor}>Create Random Color</button>
      </div>
      <p className="text-2xl font-bold mt-20">{color.type}</p>
      <p className="text-2xl font-bold mt-20">Color: {color.color}</p>
    </div>
  );
}
