import type { ReactNode } from 'react';

interface userCardProps {
  id: string;
  name?: string;
  subtitle?: ReactNode;
}

export function UserCard({ id, name, subtitle }: userCardProps) {
  const displayname = name ?? 'guest';

  return (
    <>
      <div>
        <strong>#{id}</strong>
        <p>{displayname}</p>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>
    </>
  );
}
