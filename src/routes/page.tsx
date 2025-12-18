import { Helmet } from "@modern-js/runtime/head";
import "./index.css";
import { Link, useLoaderData } from "@modern-js/runtime/router";
import { useEffect } from "react";

const Index = () => {
  const data = useLoaderData();
  console.log(data);

  useEffect(() => {
    console.log("index page mounted");
  }, []);

  return (
    <div className="container-box">
      <Helmet>
        <title>首页</title>
      </Helmet>
      <main>
        我是首页<Link to="/a">跳转到A页</Link>
        <button type="button" onClick={() => alert("index page clicked")}>
          点击我试试
        </button>
      </main>
    </div>
  );
};

export default Index;
