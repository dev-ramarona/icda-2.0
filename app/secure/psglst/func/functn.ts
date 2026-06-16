import { PsglstModelSrcprm } from "../model/modelx";

// Treatment function params
export function PsglstFunctnQueryx(params: PsglstModelSrcprm) {
  return {
    datefl_psgdtl: params.datefl_psgdtl || "",
    airlfl_psgdtl: params.airlfl_psgdtl || "",
    flnbfl_psgdtl: params.flnbfl_psgdtl || "",
    depart_psgdtl: params.depart_psgdtl || "",
    routfl_psgdtl: params.routfl_psgdtl || "",
    pnrcde_psgdtl: params.pnrcde_psgdtl || "",
    tktnfl_psgdtl: params.tktnfl_psgdtl || "",
    isitfl_psgdtl: params.isitfl_psgdtl || "",
    isittx_psgdtl: params.isittx_psgdtl || "",
    isitir_psgdtl: params.isitir_psgdtl || "",
  } as PsglstModelSrcprm;
}
