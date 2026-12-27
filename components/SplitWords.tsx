// يقسم النص لكلمات تطلع وحدة ورا الثانية (CSS بس)
export default function SplitWords({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(/\s+/).filter(Boolean).map((w, i, arr) => (
        <span key={i}>
          <span className="split-word">
            <span style={{ "--i": start + i } as React.CSSProperties}>{w}</span>
          </span>
          {i < arr.length - 1 && " "}
        </span>
      ))}
    </>
  );
}
