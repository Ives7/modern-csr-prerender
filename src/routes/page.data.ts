import { sleep } from "@/utils";

export const loader = async () => {
  console.log("index page loader");
  await sleep(200);
  console.log("index page loader end");
  return {
    version: Math.random(),
    page: "Index",
  };
};
