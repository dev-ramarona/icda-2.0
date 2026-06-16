"use client";

import { GlobalQueryxResetx } from "@/app/secure/global/func/queryx";
import {
  GlobalButtonAccent,
  GlobalButtonDanger,
  GlobalButtonInctve,
  GlobalButtonPrmary,
  GlobalButtonSccess,
  GlobalButtonWrning,
} from "../../../global/ui/button";
import {
  GlobalFormulDateip,
  GlobalFormulFileip,
  GlobalFormulFormpg,
  GlobalFormulMainpg,
  GlobalFormulSelect,
  GlobalFormulSubspg,
  GlobalFormulTextip,
} from "../../../global/ui/formul";
import {
  GlobalTablexMainpg,
  GlobalTablexTbodyx,
  GlobalTablexTheadx,
  GlobalTablexTvalue,
} from "../../../global/ui/tablex";
import { GlobalWindowFullpg } from "../../../global/ui/window";
import { PsglstModelSrcprm } from "../../model/modelx";

export default function PsglstTestrbMainpg({
  params,
}: {
  params: PsglstModelSrcprm;
}) {
  const resetx = GlobalQueryxResetx();
  return (
    <>
      <GlobalWindowFullpg titlex="Log actionx">
        <GlobalFormulMainpg>
          <GlobalFormulSubspg>
            <GlobalFormulDateip
              prmkey={"datefl_psgdtl"}
              valuex={params.datefl_psgdtl}
              plhldr={"Date flown"}
            />
            <GlobalFormulSelect
              prmkey={"airlfl_psgdtl"}
              valuex={params.airlfl_psgdtl}
              plhldr={"Airline"}
              arrstr={["JT", "ID", "IW", "IU", "OD", "SL"]}
              multpl={true}
            />
            <GlobalFormulTextip
              prmkey={"flnbfl_psgdtl"}
              valuex={params.flnbfl_psgdtl}
              plhldr={"Flight Number"}
            />
            <GlobalFormulTextip
              prmkey={"depart_psgdtl"}
              valuex={params.depart_psgdtl}
              plhldr={"Departure"}
            />
            <GlobalFormulTextip
              prmkey={"routfl_psgdtl"}
              valuex={params.routfl_psgdtl}
              plhldr={"Route"}
            />
            <GlobalFormulTextip
              prmkey={"pnrcde_psgdtl"}
              valuex={params.pnrcde_psgdtl}
              plhldr={"PNR Code"}
            />
            <GlobalFormulTextip
              prmkey={"tktnfl_psgdtl"}
              valuex={params.tktnfl_psgdtl}
              plhldr={"Ticket Number"}
            />
            <GlobalFormulSelect
              prmkey={"isitfl_psgdtl"}
              valuex={params.isitfl_psgdtl}
              plhldr={"Is it flown?"}
              arrstr={["Flown", "Not flown"]}
            />
            <GlobalFormulSelect
              prmkey={"isittx_psgdtl"}
              valuex={params.isittx_psgdtl}
              plhldr={"Is it transit?"}
              arrstr={["TX", "Non TX"]}
            />
            <GlobalFormulSelect
              prmkey={"isitir_psgdtl"}
              valuex={params.isitir_psgdtl}
              plhldr={"Is it irregular?"}
              arrstr={["IR", "Non IR"]}
            />
            <GlobalButtonWrning action={() => resetx("psgdtl")}>
              Reset
            </GlobalButtonWrning>
          </GlobalFormulSubspg>
          <GlobalFormulFormpg>
            <GlobalFormulFileip prmkey="test" plhldr="Select file" />
            <GlobalButtonPrmary action={() => {}}>Upload</GlobalButtonPrmary>
          </GlobalFormulFormpg>
          {/* <GlobalFormulSubspg>
            <GlobalFormulTextip
              prmkey={"adipisicing elit"}
              plhldr={"adipisicing elit"}
            />
            <GlobalFormulTextip
              prmkey={"adipisicing elit"}
              plhldr={"adipisicing elit"}
            />
            <GlobalFormulTextip
              prmkey={"adipisicing elit"}
              plhldr={"adipisicing elit"}
            />
            <GlobalFormulTextip
              prmkey={"adipisicing elit"}
              plhldr={"adipisicing elit"}
            />
          </GlobalFormulSubspg>
          <GlobalFormulSubspg>
            <GlobalFormulTextip prmkey={"iure alias"} plhldr={"iure alias"} />
            <GlobalFormulTextip prmkey={"iure alias"} plhldr={"iure alias"} />
          </GlobalFormulSubspg> */}
        </GlobalFormulMainpg>
        <GlobalTablexMainpg>
          <GlobalTablexTheadx>
            <GlobalTablexTvalue>action</GlobalTablexTvalue>
            {Array.from({ length: 20 }, (_, i) => (
              <GlobalTablexTvalue key={i}>header{i}</GlobalTablexTvalue>
            ))}
          </GlobalTablexTheadx>

          {Array.from({ length: 15 }, (_, i) => (
            <GlobalTablexTbodyx key={i}>
              <GlobalTablexTvalue>wd</GlobalTablexTvalue>
              {Array.from({ length: 20 }, (_, i) => (
                <GlobalTablexTvalue key={i}>
                  {(i == 19 || i == 0) && "xxx"}
                  Lorem, ipsum dolor sit amet consectetur
                  adipisicingelit.Illo,itaque.
                </GlobalTablexTvalue>
              ))}
            </GlobalTablexTbodyx>
          ))}
        </GlobalTablexMainpg>
      </GlobalWindowFullpg>
      <GlobalWindowFullpg titlex="blank">
        <div className="h-96 w-full">x</div>
      </GlobalWindowFullpg>
      <GlobalWindowFullpg titlex="blank">
        <div className="h-96 w-full"></div>
      </GlobalWindowFullpg>
      <GlobalWindowFullpg titlex="blank">
        <div className="h-96 w-full"></div>
      </GlobalWindowFullpg>
    </>
  );
}
