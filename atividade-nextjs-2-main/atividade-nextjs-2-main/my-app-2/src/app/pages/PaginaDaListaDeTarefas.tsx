"use client";

import { useState } from "react";
import Input from "../components/Input";
import ListaDeTarefas from "../components/ListaDeTarefas";
import Titulo from "../components/Titulo";
import BotaoAdicionar from "../components/BotaoAdicionar";

export default function PaginaDaListaDeTarefas() {
  const [tarefa, setTarefa] = useState<string>("");
  const [tarefas, setTarefas] = useState<string[]>([]);

  const adicionarTarefa = () => {
    if (tarefa.trim()) {
      setTarefas((prev) => [...prev, tarefa]);
      setTarefa("");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 border rounded">
      <Titulo texto="Lista de Tarefas" />

      <Input
        value={tarefa}
        onChange={setTarefa}
        placeholder="Informe a tarefa"
      />

      <BotaoAdicionar aoClicar={adicionarTarefa} />

      <ListaDeTarefas tarefas={tarefas} />
    </div>
  );
}
