import { sleep } from "@/utils";

export const loader = async () => {
  console.log("a client loader");
  await sleep(200);
  console.log("a client loader end");
  return {
    version: Math.random(),
    page: "a",
  };
};
