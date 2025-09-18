import React, { useState } from "react"; 
import axios from 'axios';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import App from "./App";


function App (){ 
    const [cep, setCep] = useState (null); 

    const handleInputChange = (event) => {
        setCep(event.target.value);
    };

    const handleClick = async () => {
        alert(`O CEP digitado foi: ${cep}`);

        if (!cep){
            alert("Por favor, insira um CEP");
            return;
        }
        try {
            const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
            const data = response.data;

            if (data.erro) {
                alert("CEP não encontrado");
                return;
            } else {
                console.log('Dados do CEP:', data);
                
            }
        } catch (error) { 
            console.error("Erro ao buscar CEP:", error);
            alert("Ocorreu um erro ao buscar o CEP. Tente novamente.");
        }
    };

    return ( 
        <> 
            <InputText id="cep-input"
            value={cep}
            onChange={handleInputChange} className="mb-3 w-50" placeholder="Ex: 01001000" />
            <Button label="Buscar" icon="pi pi-search" onClick={handleClick} />
        </>
    );
}

export default App;