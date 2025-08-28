import { useState } from "react";
import { ImagePreview } from "../components/imagePreview.tsx"
import { ImageUploader } from "../components/imageUploader.tsx"



const Homepage: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
    } else {
      console.error('Por favor, selecione um arquivo de imagem válido.');
    }
  };

  const handleChangeImage = () => {
    setSelectedFile(null);
  };
  
  const handleScan = () => {
    if (selectedFile) {
        console.log("Escaneamento concluído para o arquivo:", selectedFile.name);
    }
  };

  return (
    <div className="bg-gray-900 text-white flex items-center justify-center min-h-screen p-4 font-sans">
      <div className="w-full max-w-lg mx-auto bg-gray-800 rounded-2xl shadow-2xl p-6 md:p-8 transition-all duration-300">
        <div className="text-center mb-6">
          <h1 className="text-3xl text-white md:text-4xl font-bold bg-clip-text">TCG Card Scanner</h1>
          <p className="text-gray-400 mt-2">Envie uma imagem da sua carta para identificá-la.</p>
        </div>
        
        {!selectedFile ? (
          <ImageUploader onFileSelect={handleFileSelect} />
        ) : (
          <ImagePreview file={selectedFile} onScan={handleScan} onChange={handleChangeImage} />
        )}

      </div>
    </div>
  );
}

export default Homepage;
