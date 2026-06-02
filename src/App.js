import { useRoutes } from "react-router-dom";
// 1.引入router
import router from "./router/router";

function App() {
  const element = useRoutes(router)
  return (
    <div className="App">
       {element}
    </div>
  );
}

export default App;
// 2.注册完路由之后 到index.js中 进行包裹
// 3.到Good页面进行数据的渲染
