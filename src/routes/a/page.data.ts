import { sleep } from "@/utils";

export const loader = async () => {
  console.log("a page loader");
  await sleep(200);
  console.log("a page loader end");
  return {
    version: Math.random(),
    page: "a",
  };
};
