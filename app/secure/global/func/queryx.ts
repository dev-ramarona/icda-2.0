"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function GlobalQueryxRplace() {
  const srcprm = useSearchParams();
  const ptname = usePathname();
  const router = useRouter();
  return function (queryx: string | string[], params: string | string[]) {
    const setprm = new URLSearchParams(srcprm);
    if (Array.isArray(queryx) && Array.isArray(params))
      queryx.forEach((q, n) =>
        params[n] == "" ? setprm.delete(q) : setprm.set(q, params[n]),
      );
    else if (Array.isArray(queryx) && !Array.isArray(params))
      queryx.forEach((q) =>
        params == "" ? setprm.delete(q) : setprm.set(q, params),
      );
    else if (!Array.isArray(queryx) && !Array.isArray(params)) {
      if (params === "") setprm.delete(queryx);
      else setprm.set(queryx, params);
    }
    router.push(`${ptname}?${setprm.toString()}`, { scroll: false });
  };
}

export function GlobalQueryxResetx() {
  const srcprm = useSearchParams();
  const ptname = usePathname();
  const router = useRouter();
  return function (queryx: string) {
    const setprm = new URLSearchParams(srcprm);
    for (const key of [...setprm.keys()])
      if (key.includes(queryx)) setprm.delete(key);
    router.push(`${ptname}?${setprm.toString()}`, { scroll: false });
  };
}
