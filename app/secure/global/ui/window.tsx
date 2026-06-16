export function GlobalWindowFullpg({
  titlex,
  children,
}: {
  titlex: string;
  children: React.ReactNode;
}) {
  return (
    <div className="z-0 h-160 max-h-fit w-full md:w-full">
      <div className="h-full max-h-fit w-full p-3">
        <div className="ring-prmary-100 h-full max-h-fit w-full rounded-xl bg-white p-3 ring-2">
          <div className="flex h-full max-h-fit w-full flex-col rounded-md bg-white">
            <div className="text-prmary-300 flex h-10 w-full items-center px-3 text-base font-semibold">
              {titlex}
            </div>
            <div className="flex h-140 max-h-fit w-full flex-col items-center justify-center">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GlobalWindowHalfpg({
  titlex,
  children,
}: {
  titlex: string;
  children: React.ReactNode;
}) {
  return (
    <div className="z-0 h-160 max-h-fit w-full md:w-1/2">
      <div className="h-full max-h-fit w-full p-3">
        <div className="ring-prmary-100 h-full max-h-fit w-full rounded-xl bg-white p-3 ring-2">
          <div className="flex h-full max-h-fit w-full flex-col rounded-md bg-white">
            <div className="text-prmary-300 flex h-10 w-full items-center px-3 text-base font-semibold">
              {titlex}
            </div>
            <div className="flex h-140 max-h-fit w-full flex-col items-center justify-center">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export function GlobalWindowQuarpg({
  titlex,
  children,
}: {
  titlex: string;
  children: React.ReactNode;
}) {
  return (
    <div className="z-0 h-160 max-h-fit w-full md:w-1/4">
      <div className="h-full max-h-fit w-full p-3">
        <div className="ring-prmary-100 h-full max-h-fit w-full rounded-xl bg-white p-3 ring-2">
          <div className="flex h-full max-h-fit w-full flex-col rounded-md bg-white">
            <div className="text-prmary-300 flex h-10 w-full items-center px-3 text-base font-semibold">
              {titlex}
            </div>
            <div className="flex h-140 max-h-fit w-full flex-col items-center justify-center">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
