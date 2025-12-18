import "./index.css";
import { Helmet } from "@modern-js/runtime/head";
import { Link, useLoaderData } from "@modern-js/runtime/router";
import { useEffect } from "react";

const Index = () => {
  const data = useLoaderData();
  console.log(data);

  useEffect(() => {
    console.log("a page mounted");
  }, []);

  return (
    <div className="container-box">
      <Helmet>
        <title>A页面</title>
      </Helmet>
      <main>
        我是A页面
        <Link to="/">跳转到首页</Link>
        <button type="button" onClick={() => alert("a page clicked")}>
          点击我试试
        </button>
      </main>
    </div>
  );
};

export default Index;
