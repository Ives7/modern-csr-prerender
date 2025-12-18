import { sleep } from "@/utils";

export const loader = async () => {
  console.log("index client loader");
  await sleep(200);
  console.log("index client loader end");
  return {
    version: Math.random(),
    page: "Index",
  };
};
