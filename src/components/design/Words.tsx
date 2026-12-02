/** Splits a sentence into word spans so SiteMotion can light them up on scroll. */
export default function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} data-word className="inline">
          {w}{" "}
        </span>
      ))}
    </>
  );
}
