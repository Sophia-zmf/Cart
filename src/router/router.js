// 1.引入需要的页面
import Good from "../pages/Good"
import GoodInfo from "../pages/GoodInfo";
import Cart from "../pages/Cart";

// 2.创建路由表
const routes = [
    {
        path:'/',
        element:<Good/>
    },
    {
        path:'/goodInfo/:goodId',
        element:<GoodInfo/>
    },
    {
        path:'/cart',
        element:<Cart/>
    },
]
// 3.抛出路由
export default routes

// 4.去app.js页面