interface TituloProps {
  texto: string;
}
export default function Titulo({ texto }: TituloProps) {
  return <h1 className="text-xl font-bold mb-4">{texto}</h1>;
}
