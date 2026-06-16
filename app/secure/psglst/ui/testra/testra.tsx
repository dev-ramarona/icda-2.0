"use client";

import {
  GlobalWindowHalfpg,
  GlobalWindowQuarpg,
} from "../../../global/ui/window";
import { PsglstModelSrcprm } from "../../model/modelx";

export default function PsglstTestraMainpg({
  params,
}: {
  params: PsglstModelSrcprm;
}) {
  return (
    <>
      <GlobalWindowHalfpg titlex="Log action">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat
        reprehenderit debitis numquam quae fugit doloribus. Facilis qui
        laboriosam voluptatem ducimus, iure alias omnis praesentium? Iure nam
        sint asperiores non expedita.
      </GlobalWindowHalfpg>
      <GlobalWindowQuarpg titlex="Log action">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat
        reprehenderit debitis numquam quae fugit doloribus. Facilis qui
        laboriosam voluptatem ducimus, iure alias omnis praesentium? Iure nam
        sint asperiores non expedita.
      </GlobalWindowQuarpg>
      <GlobalWindowQuarpg titlex="Log action">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat
        reprehenderit debitis numquam quae fugit doloribus. Facilis qui
        laboriosam voluptatem ducimus, iure alias omnis praesentium? Iure nam
        sint asperiores non expedita. Lorem ipsum
      </GlobalWindowQuarpg>
    </>
  );
}
