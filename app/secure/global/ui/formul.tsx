"use client";

import { ChangeEvent, useEffect, useId, useRef, useState } from "react";
import { GlobalQueryxRplace } from "../func/queryx";
import {
  GlobalIconixEditxt,
  GlobalIconixClnder,
  GlobalIconixFileip,
  GlobalIconixHambar,
} from "./iconix";

export function GlobalFormulMainpg({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-32 max-h-fit min-h-fit w-full flex-col items-center justify-between gap-y-3 px-0 py-1.5 md:flex-row md:px-1.5">
      {children}
    </div>
  );
}

export function GlobalFormulSubspg({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full w-full flex-wrap justify-start px-3 md:max-w-fit md:justify-start md:gap-x-0">
      {children}
    </div>
  );
}

export function GlobalFormulFormpg({
  children,
  action,
}: {
  children: React.ReactNode;
  action?: string;
}) {
  return (
    <form
      className="flex h-full w-full flex-wrap justify-start px-3 md:max-w-fit md:justify-start md:gap-x-0"
      method="POST"
      encType="multipart/form-data"
      action={action}
    >
      {children}
    </form>
  );
}

export function GlobalFormulTextip({
  prmkey,
  valuex,
  plhldr,
}: {
  prmkey: string;
  valuex?: string;
  plhldr?: string;
}) {
  const [tmpval, tmpvalSet] = useState(valuex ? valuex : "");
  const usedid = useId();
  const rplprm = GlobalQueryxRplace();
  const fnrplp = function (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    const key = e.target.name;
    const val = e.target.value;
    tmpvalSet(val);
    rplprm(key, val);
  };
  useEffect(() => {
    tmpvalSet(valuex ? valuex : "");
  }, [valuex]);
  return (
    <div className="relative h-11 w-1/2 px-1.5 py-3 md:h-13 md:w-36 md:max-w-1/2">
      <div className="ring-prmary-100 relative flex h-full w-full items-center justify-start rounded-md ring-2">
        <input
          className="peer h-full w-full cursor-pointer overflow-hidden"
          id={usedid}
          type="text"
          name={prmkey}
          value={tmpval}
          onChange={(e) => fnrplp(e)}
        />
        <label
          className={`absolute flex h-full w-full cursor-pointer items-center rounded-xl px-1.5 font-semibold duration-300 select-none peer-focus:z-30 ${
            tmpval.length > 0
              ? "-translate-y-full text-[0.6rem] md:-translate-y-5/6"
              : "text-prmary-200/70 peer-focus:-translate-y-full peer-focus:text-[0.6rem] md:peer-focus:-translate-y-5/6"
          } `}
          htmlFor={usedid}
        >
          {plhldr ? plhldr : ""}
        </label>
        <div
          className={`fill-prmary-200 pointer-events-none absolute duration-300 ${
            tmpval.length > 0
              ? "-right-2 scale-75 rounded-md bg-white py-0.5 md:-right-2.5 md:py-1.5"
              : "right-0.5"
          }`}
        >
          <GlobalIconixEditxt />
        </div>
      </div>
    </div>
  );
}

export function GlobalFormulFileip({
  prmkey,
  plhldr,
}: {
  prmkey: string;
  plhldr?: string;
}) {
  const [filedt, filedtSet] = useState<FileList | null>(null);
  const [filenm, filenmSet] = useState<string>("");
  const fnfile = (e: React.ChangeEvent<HTMLInputElement>) => {
    filedtSet(e.target.files);
    if (e.target.files && e.target.files.length > 1) {
      filenmSet(`${e.target.files.length} files selected`);
    } else if (e.target.files && e.target.files.length == 1) {
      filenmSet(e.target.files[0].name);
    } else filenmSet("");
  };
  const usedid = useId();
  return (
    <div className="relative h-11 w-1/2 px-1.5 py-3 md:h-13 md:w-36 md:max-w-1/2">
      <div className="ring-prmary-100 relative flex h-full w-full items-center justify-start rounded-md ring-2">
        <input type="hidden" name="fileup" value={JSON.stringify(filedt)} />
        <input
          className="peer h-full w-full cursor-pointer overflow-hidden"
          hidden={true}
          id={usedid}
          type="file"
          name={prmkey}
          accept=".csv"
          multiple
          onChange={(e) => fnfile(e)}
        />
        <label
          className={`absolute flex h-full w-full cursor-pointer items-center rounded-xl px-1.5 font-semibold duration-300 select-none peer-focus:z-30 ${
            filenm.length > 0
              ? "-translate-y-full text-[0.6rem] md:-translate-y-5/6"
              : "text-prmary-200/70 peer-focus:-translate-y-full peer-focus:text-[0.6rem] md:peer-focus:-translate-y-5/6"
          } `}
          htmlFor={usedid}
        >
          {plhldr ? plhldr : ""}
        </label>
        <div
          className={`fill-prmary-200 pointer-events-none absolute duration-300 ${
            filenm.length > 0
              ? "-right-2 scale-75 rounded-md bg-white py-0.5 md:-right-2.5 md:py-1.5"
              : "right-0.5"
          }`}
        >
          <GlobalIconixFileip />
        </div>
        <label
          className={`text-prmary-200/70 absolute flex h-full w-full cursor-pointer items-center px-1.5 font-semibold duration-300`}
          htmlFor={usedid}
        >
          <div className="flex h-full w-full items-center justify-start overflow-hidden">
            {filenm ? filenm : ""}
          </div>
        </label>
      </div>
    </div>
  );
}

export function GlobalFormulDateip({
  prmkey,
  valuex,
  plhldr,
  ardate,
}: {
  prmkey: string;
  valuex?: string;
  plhldr?: string;
  ardate?: string[];
}) {
  const usedid = useId();
  const refdte = useRef<HTMLInputElement>(null);
  const lgdate = ardate && ardate.length;
  const mndate = lgdate ? ardate[0] : "";
  const mxdate = lgdate ? ardate[ardate.length - 1] : "";
  const [tmpval, tmpvalSet] = useState(valuex ? valuex : mxdate);
  const rplprm = GlobalQueryxRplace();
  const pckrdt = () => refdte.current?.showPicker();
  const fnrplp = function (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    const key = e.target.name;
    const val = e.target.value;
    tmpvalSet(val);
    rplprm(key, val);
  };
  useEffect(() => {
    tmpvalSet(valuex ? valuex : "");
  }, [valuex]);
  return (
    <div className="relative h-11 w-1/2 px-1.5 py-3 md:h-13 md:w-36 md:max-w-1/2">
      <div className="ring-prmary-100 relative flex h-full w-full items-center justify-start rounded-md ring-2">
        <input
          className={`peer h-full w-full cursor-pointer overflow-hidden duration-300 ${
            tmpval.length > 0 ? "" : "opacity-0 focus:opacity-100"
          }`}
          id={usedid}
          type="date"
          name={prmkey}
          value={tmpval ?? ""}
          min={mndate}
          max={mxdate}
          onChange={(e) => fnrplp(e)}
          ref={refdte}
          onClick={pckrdt}
        />
        <label
          className={`absolute flex h-full w-full cursor-pointer items-center rounded-xl px-1.5 font-semibold duration-300 select-none peer-focus:z-30 ${
            tmpval.length > 0
              ? "-translate-y-full text-[0.6rem] md:-translate-y-5/6"
              : "text-prmary-200/70 peer-focus:-translate-y-full peer-focus:text-[0.6rem] md:peer-focus:-translate-y-5/6"
          } `}
          htmlFor={usedid}
        >
          {plhldr ? plhldr : ""}
        </label>
        <div
          className={`fill-prmary-200 pointer-events-none absolute duration-300 ${
            tmpval.length > 0
              ? "-right-2 scale-75 rounded-md bg-white py-0.5 md:-right-2.5 md:py-1.5"
              : "right-0.5"
          }`}
        >
          <GlobalIconixClnder />
        </div>
      </div>
    </div>
  );
}

export function GlobalFormulSelect({
  prmkey,
  valuex,
  plhldr,
  arrstr,
  multpl,
}: {
  prmkey: string;
  valuex?: string;
  plhldr?: string;
  arrstr?: string[];
  multpl?: boolean;
}) {
  const [tmpval, tmpvalSet] = useState(valuex ? valuex : "");
  const [onclik, onclikSet] = useState(false);
  const divref = useRef<HTMLDivElement>(null);
  const usedid = useId();
  const rplprm = GlobalQueryxRplace();
  const fnrplp = function (key: string, val: string) {
    let nowval = val;
    if (multpl) {
      const arrval: string[] = [];
      if (tmpval != "") arrval.push(...tmpval.split("/"));
      if (!tmpval.includes(val)) {
        arrval.push(val);
      } else arrval.splice(arrval.indexOf(val), 1);
      nowval = arrval.join("/");
    } else onclikSet(false);
    tmpvalSet(nowval);
    rplprm(key, nowval);
  };
  useEffect(() => {
    tmpvalSet(valuex ? valuex : "");
    const mousecFnc = (event: MouseEvent) =>
      divref.current &&
      !divref.current.contains(event.target as Node) &&
      onclikSet(false);
    document.addEventListener("mousedown", mousecFnc);
    return () => document.removeEventListener("mousedown", mousecFnc);
  }, [valuex]);
  return (
    <div
      className="relative h-11 w-1/2 px-1.5 py-3 md:h-13 md:w-36 md:max-w-1/2"
      ref={divref}
    >
      <div
        className="ring-prmary-100 relative flex h-full w-full items-center justify-start rounded-md ring-2"
        onClick={() => onclikSet(!onclik)}
      >
        <div
          className={`fill-prmary-200 pointer-events-none absolute duration-300 ${
            tmpval.length > 0
              ? "-right-2 scale-75 rounded-md bg-white py-0.5 md:-right-2.5 md:py-1.5"
              : "right-0.5"
          }`}
        >
          <GlobalIconixHambar />
        </div>
        <div
          className={`text-prmary-400 absolute flex h-full w-full cursor-pointer items-center px-1.5 font-medium duration-300`}
        >
          <div className="flex h-full w-full items-center justify-start overflow-hidden">
            {tmpval ? tmpval : ""}
          </div>
        </div>
        <label
          className={`absolute flex h-full w-full cursor-pointer items-center rounded-xl px-1.5 font-semibold duration-300 select-none peer-focus:z-30 ${
            tmpval.length > 0 || onclik
              ? "-translate-y-full text-[0.6rem] md:-translate-y-5/6"
              : "text-prmary-200/70"
          } `}
          htmlFor={usedid}
        >
          {plhldr ? plhldr : ""}
        </label>
      </div>
      <div
        className={`absolute z-30 flex w-full justify-center pr-3 duration-300 ${
          onclik ? "h-full pt-1.5 opacity-100" : "h-0 opacity-0"
        }`}
      >
        <div className="ring-prmary-100 h-[250%] max-h-fit w-full overflow-auto rounded-md bg-white ring-2">
          {arrstr?.map((val, key) => (
            <div className="h-1/3 w-full p-1" key={key}>
              <div
                className={`ring-prmary-100 flex h-full w-full cursor-pointer items-center justify-center rounded-md font-semibold whitespace-nowrap ring-2 duration-300 ${
                  tmpval.includes(val)
                    ? "bg-accent-400 hover:bg-accent-300 text-white"
                    : "hover:bg-prmary-100"
                }`}
                onClick={() => fnrplp(prmkey, val)}
              >
                {val}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
