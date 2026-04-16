import  { useState, useEffect } from "react";

export default function SaludoClase() {

    //1.  declaramos estados
    const [phrase, setPhrase] = useState([]);
    const [randomNumber, setRandomNumber] = useState(0);

    //2.  Cargamos la frase motivacional al iniciar el componente
    const motivacion = useEffect(() => {    
        const fetchPhrase = async () => {
            try { 
                const response = await fetch("https://www.positive-api.online/phrases/esp");
                const data = await response.json();    
                                                                                
                setPhrase(data);
            } catch (error) 
            {
                console.error("Error fetching phrase:", error);
            } 
            finally
            {
                const randomIndex = Math.floor(Math.random() * 40);
                setRandomNumber(randomIndex);                
            }                  
        }

        fetchPhrase();
    },[]);


    //3.  Renderizamos el componente
    return (
        <div>
            <h1>Hola Clase</h1>
            <p>{phrase[randomNumber]?.text}</p>      
        </div>
    )
}