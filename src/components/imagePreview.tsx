import { useState } from "react";
import Tesseract from 'tesseract.js'; // Exemplo com Tesseract.js

interface ImagePreviewProps {
  file: File;
  onScan: () => void;
  onChange: () => void;
}

export const ImagePreview: React.FC<ImagePreviewProps> = ({ file, onScan, onChange }) => {
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  
  const handleScanClick = () => {
      setIsScanning(true);
      setTimeout(async () => {
          await handleRecognizeText()
          setIsScanning(false);
          onScan(); 
      }, 1500);
  };

  const handleRecognizeText = async () => {
      if (!URL.createObjectURL(file)) {
        alert('Por favor, selecione uma imagem!');
        return;
      }
  
      setLoading(true);
      const worker = await Tesseract.createWorker(); // Cria um worker do Tesseract
  
      // Carrega o modelo de idioma português
      await worker.load();
      // await worker.loadLanguage('por');
      // await worker.initialize('por');
  
      const { data: { text } } = await worker.recognize(URL.createObjectURL(file)); // Reconhece o texto da imagem
      console.log("AAAA");
      setText(text);
      setIsScanning(false);
    };
  
  return (
    <div id="preview-container" className="text-center">
      <div className="relative w-full max-w-xs mx-auto mb-4">
        <img src={URL.createObjectURL(file)} alt="Pré-visualização da carta" className="rounded-xl w-full h-auto shadow-lg"/>
      </div>
      <p className="text-gray-300 mb-4 truncate">{file.name}</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button 
          onClick={handleScanClick} 
          disabled={isScanning}
          className="w-full sm:w-auto bg-blue-500 hover:from-blue-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isScanning ? 'Analisando...' : 'Escanear Carta'}
        </button>
        <button 
          onClick={onChange} 
          className="w-full sm:w-auto bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300"
        >
          Limpar
        </button>
      </div>
      <h1>{text}</h1>
    </div>
  );
};
