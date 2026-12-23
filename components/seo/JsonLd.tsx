/** Renders structured data. `<` is escaped so content can never close the script tag. */
export const JsonLd = ({ data }: { data: object | object[] }) => (
  <>
    {(Array.isArray(data) ? data : [data]).map((item, i) => (
      <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }} />
    ))}
  </>
);
