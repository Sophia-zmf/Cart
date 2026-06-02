// 1.使用configureStore
import { configureStore } from "@reduxjs/toolkit";
// 2.注册子仓库
import cartReducer from "./modules/cartSlice";

const store = configureStore({
    // 注册子模块
    reducer:{
        cart:cartReducer
    }
})
// 3.抛出去
export default store
// 到index.js 注册全局使用           