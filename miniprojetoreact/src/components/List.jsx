import "./List.css";

function List({ tarefas, onRemove }) {
  return (
    <ul className="list">
      {tarefas.map((tarefa, index) => (
        <li key={index}>
          {tarefa}
          <button onClick={() => onRemove(index)}>Feito</button>
        </li>
      ))}
    </ul>
  );
}

export default List;
