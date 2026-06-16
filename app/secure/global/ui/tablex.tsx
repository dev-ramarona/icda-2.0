export function GlobalTablexMainpg({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="z-10 h-full max-h-fit w-full overflow-auto">
      <table className="w-full">{children}</table>
    </div>
  );
}

export function GlobalTablexTheadx({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <thead className="bg-prmary-100/50 text-prmary-400 sticky top-0 rounded-t-3xl text-sm font-semibold backdrop-blur-xs">
      <tr>{children}</tr>
    </thead>
  );
}

export function GlobalTablexTbodyx({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <tbody>
      <tr>{children}</tr>
    </tbody>
  );
}

export function GlobalTablexTvalue({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <td className="px-3 py-3 first:rounded-tl-lg last:rounded-tr-2xl">
      {children}
    </td>
  );
}
