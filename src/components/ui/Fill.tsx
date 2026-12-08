import { Fragment, type ReactNode } from "react";

/**
 * A translated sentence with {braces} filled in by elements, such as the
 * business name or a price wrapped in <Keep> so translators leave it alone:
 * <Fill text="Llame a {name}" name={<Keep>Gutter Guys</Keep>} />.
 */
export function Fill({
  text,
  ...values
}: { text: string } & Record<string, ReactNode>) {
  const parts = text.split(/\{(\w+)\}/);
  return (
    <>
      {parts.map((part, i) => (
        // Odd parts are the names inside the braces.
        <Fragment key={i}>
          {i % 2 === 1 ? (part in values ? values[part] : `{${part}}`) : part}
        </Fragment>
      ))}
    </>
  );
}
