import { useState } from "react";
import "./App.css";
import Form from "./components/Form";
import List from "./components/List";

function App() {
  const [tarefas, setTarefas] = useState([]);

  const adicionarTarefa = (novaTarefa) => {
    setTarefas([...tarefas, novaTarefa]);
  };

  const removerTarefa = (index) => {
    setTarefas(tarefas.filter((_, i) => i !== index));
  };

  return (
    <div className="app">
      <h1>Lista de Tarefas</h1>
      <Form onAdd={adicionarTarefa} />
      <List tarefas={tarefas} onRemove={removerTarefa} />
    </div>
  );
}

export default App;
