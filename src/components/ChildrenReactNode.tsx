import type { ReactNode } from 'react';

type panelprops = {
  title: string;
  children?: ReactNode;
};

export function Panel({ title, children }: panelprops) {
  return (
    <>
      <section>
        <h1>{title}</h1>
        <h1>{children ?? <em>no children</em>}</h1>
      </section>
    </>
  );
}

interface RequiredChildernProps {
  title: string;
  children: ReactNode;
}

export function RequiredChildrens({ title, children }: RequiredChildernProps) {
  return (
    <>
      <section>
        <h1>{title}</h1>
        <h1>{children ?? <em>no children</em>}</h1>
      </section>
    </>
  );
}
