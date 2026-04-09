function TodoItem({ tache, changerEtat, supprimerTache }) {
  return (
    <li>
      <span
        className={tache.terminee ? "completed" : ""}
        onClick={() => changerEtat(tache.id)}
      >
        {tache.texte}
      </span>

      <button className="delete-btn" onClick={() => supprimerTache(tache.id)}>
        X
      </button>
    </li>
  );
}

export default TodoItem;