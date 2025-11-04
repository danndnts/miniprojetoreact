import { useState } from "react";
import "./Form.css";

function Form({ onAdd }) {
  const [tarefa, setTarefa] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tarefa.trim() === "") return;
    onAdd(tarefa);
    setTarefa("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Digite uma tarefa"
        value={tarefa}
        onChange={(e) => setTarefa(e.target.value)}
      />
      <button type="submit">Adicionar</button>
    </form>
  );
}

export default Form;
