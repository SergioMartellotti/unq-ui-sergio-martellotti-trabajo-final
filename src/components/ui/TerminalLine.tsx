type TerminalLineProps = {
  text: string;
  // true -> muestra el cursor "_" parpadeando al final, como una terminal esperando.
  cursor?: boolean;
};

// Línea de "mensaje del sistema": prompt ">" verde y texto en Share Tech Mono.
export default function TerminalLine({ text, cursor = false }: TerminalLineProps) {
  return (
    <span className="font-matrix text-[18px] leading-[26px] text-primary">
      <span aria-hidden="true">&gt; </span>
      {text}
      {cursor && (
        <span aria-hidden="true" className="animate-blink motion-reduce:animate-none">
          _
        </span>
      )}
    </span>
  );
}
