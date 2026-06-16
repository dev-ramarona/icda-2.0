export function GlobalButtonPrmary({
  action,
  children,
}: {
  action?: React.MouseEventHandler<HTMLButtonElement>;
  children: React.ReactNode;
}) {
  return (
    <div className="relative h-11 w-1/2 px-1.5 py-3 md:h-13 md:w-36 md:max-w-1/2">
      <button
        className="bg-prmary-400 ring-prmary-200 hover:ring-prmary-500 hover:bg-prmary-300 relative flex h-full w-full cursor-pointer items-center justify-start rounded-md px-1.5 font-semibold text-white shadow-md ring-2 duration-300 hover:ring-2"
        type="submit"
        onClick={action && action}
      >
        {children}
      </button>
    </div>
  );
}

export function GlobalButtonAccent({
  action,
  children,
}: {
  action?: React.MouseEventHandler<HTMLButtonElement>;
  children: React.ReactNode;
}) {
  return (
    <div className="relative h-11 w-1/2 px-1.5 py-3 md:h-13 md:w-36 md:max-w-1/2">
      <button
        className="bg-accent-400 ring-accent-200 hover:ring-accent-500 hover:bg-accent-300 relative flex h-full w-full cursor-pointer items-center justify-start rounded-md px-1.5 font-semibold text-white shadow-md ring-2 duration-300 hover:ring-2"
        type="submit"
        onClick={action && action}
      >
        {children}
      </button>
    </div>
  );
}

export function GlobalButtonWrning({
  action,
  children,
}: {
  action?: React.MouseEventHandler<HTMLButtonElement>;
  children: React.ReactNode;
}) {
  return (
    <div className="relative h-11 w-1/2 px-1.5 py-3 md:h-13 md:w-36 md:max-w-1/2">
      <button
        className="bg-wrning-400 ring-wrning-200 hover:ring-wrning-500 hover:bg-wrning-300 relative flex h-full w-full cursor-pointer items-center justify-start rounded-md px-1.5 font-semibold text-white shadow-md ring-2 duration-300 hover:ring-2"
        type="submit"
        onClick={action && action}
      >
        {children}
      </button>
    </div>
  );
}

export function GlobalButtonSccess({
  action,
  children,
}: {
  action?: React.MouseEventHandler<HTMLButtonElement>;
  children: React.ReactNode;
}) {
  return (
    <div className="relative h-11 w-1/2 px-1.5 py-3 md:h-13 md:w-36 md:max-w-1/2">
      <button
        className="bg-sccess-400 ring-sccess-200 hover:ring-sccess-500 hover:bg-sccess-300 relative flex h-full w-full cursor-pointer items-center justify-start rounded-md px-1.5 font-semibold text-white shadow-md ring-2 duration-300 hover:ring-2"
        type="submit"
        onClick={action && action}
      >
        {children}
      </button>
    </div>
  );
}

export function GlobalButtonDanger({
  action,
  children,
}: {
  action?: React.MouseEventHandler<HTMLButtonElement>;
  children: React.ReactNode;
}) {
  return (
    <div className="relative h-11 w-1/2 px-1.5 py-3 md:h-13 md:w-36 md:max-w-1/2">
      <button
        className="bg-danger-400 ring-danger-200 hover:ring-danger-500 hover:bg-danger-300 relative flex h-full w-full cursor-pointer items-center justify-start rounded-md px-1.5 font-semibold text-white shadow-md ring-2 duration-300 hover:ring-2"
        type="submit"
        onClick={action && action}
      >
        {children}
      </button>
    </div>
  );
}

export function GlobalButtonInctve({
  action,
  children,
}: {
  action?: React.MouseEventHandler<HTMLButtonElement>;
  children: React.ReactNode;
}) {
  return (
    <div className="relative h-11 w-1/2 px-1.5 py-3 md:h-13 md:w-36 md:max-w-1/2">
      <button
        className="bg-inctve-400 ring-inctve-200 hover:ring-inctve-500 hover:bg-inctve-300 relative flex h-full w-full cursor-pointer items-center justify-start rounded-md px-1.5 font-semibold text-white shadow-md ring-2 duration-300 hover:ring-2"
        type="submit"
        onClick={action && action}
      >
        {children}
      </button>
    </div>
  );
}
