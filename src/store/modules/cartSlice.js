import { createSlice } from '@reduxjs/toolkit'

// 7.优化
const localcartStorage = ()=>{
    // 7.1 从本地存储中 根据key 为 ‘cart’来获取数据
    const data = localStorage.getItem('cart')
    // 7.2 三元表达式判断
    // JSON.parse(data) 将数据变成数组
    return data ? JSON.parse(data) : []
}

const cartSlice = createSlice({
  name: 'cart',
  initialState:{
    // 1.用于存放购物车的数据
    // cart:[]
    cart:localcartStorage()
  },
  reducers: {
    // 2.添加商品到购物车
    addCart(state,action){
        // 2.1判断购物车是否存在该商品
        const index = state.cart.findIndex(item => item.id === action.payload.id)
        if(index === -1){
            // 2.2如果不存在 直接添加到购物车
            state.cart.push(action.payload)
        }else{
            //2.3如果存在 则修改商品的数量
            state.cart[index].num += action.payload.num
        }
    },
    // 6.添加删除购物车数据的方法
    delCart(state,action){
        state.cart = state.cart.filter(item => item.id !== action.payload.id)
    }
  }
});
// 3.解构方法
const {addCart,delCart} = cartSlice.actions
// 4.获取reducer
const cartReducer = cartSlice.reducer
// 5.将方法和reducer抛出
export {addCart,delCart}
export default cartReducer
// 到store.js中导入小仓库