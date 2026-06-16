import { PsglstFunctnQueryx } from "./func/functn";
import { PsglstModelSrcprm } from "./model/modelx";
import PsglstTestraMainpg from "./ui/testra/testra";
import PsglstTestrbMainpg from "./ui/testrb/testrb";

export default async function Page(params: {
  searchParams: Promise<PsglstModelSrcprm>;
}) {
  const paramx = PsglstFunctnQueryx(await params.searchParams);
  return (
    <>
      <PsglstTestraMainpg params={paramx} />
      <PsglstTestrbMainpg params={paramx} />
    </>
  );
}
