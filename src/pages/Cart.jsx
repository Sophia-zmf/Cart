import React, { useEffect } from 'react'
// 展示购物车内容
// 1.引入 useSelector 和 useDispatch 
import {useSelector,useDispatch} from 'react-redux'
import { delCart } from '../store/modules/cartSlice';

export default function Cart() {

    // 2.用useSelector获取购物车的数据
    const cartItems = useSelector(state => state.cart.cart)
    console.log(cartItems);
    
    // 4.创建删除购物车数据的方法
    const dispatch = useDispatch()
    const handledeleteItem = (id)=>{
        dispatch(delCart({id:id}))
    }
    // 6.优化 将cart存入本地 解决刷新购物车数据丢失的问题 
    useEffect(()=>{
        // 把购物车数据存到本地localStorage.setItem(key,data)
        // localStorage 只能存放字符串 不能存放数组
        localStorage.setItem('cart',JSON.stringify(cartItems))

    },[cartItems])

    // 5.1 计算总金额
    const totalAmount = cartItems.reduce((total,item)=>{
        return total + item.price * item.num
    },0)
  return (
    <div>
        <h1>Cart---购物车页面的内容</h1>
        {/* 3.商品数据的渲染 */}
        {/* cellPadding：文字和边框的距离（内边距）borderCollapse:'collapse'：合并边距 变成单线 */}
        <table border="1" cellPadding='10' style={{width:'100%',borderCollapse:'collapse',margin:'20px'}}>
            <thead>
                <tr>
                    <th>Img</th>
                    <th>Title</th>
                    <th>Price</th>
                    <th>Number</th>
                    <th>Total Price</th>
                    <th>Operate</th>
                </tr>
            </thead>
            <tbody>
                {cartItems.map(item =>(
                    <tr key={item.id}>
                        <td><img src={item.img} alt="" style={{width:'50px'}}/></td>
                        <td>{item.title}</td>
                        <td>${item.price.toFixed(2)}</td>
                        <td>{item.num}</td>
                        <td>${(item.price * item.num).toFixed(2)}</td>
                        <td>
                            <button onClick={()=>handledeleteItem(item.id)}>del</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>

        {/* 5.添加总金额 */}
        <div style={{textAlign:'right',marginTop:'20px',fontSize:'16px'}}>
            <strong>Total Amount:$ {totalAmount}</strong>
        </div>
        
    </div>
  )
}
