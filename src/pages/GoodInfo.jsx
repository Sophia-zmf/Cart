import React, { useState } from 'react'

// 展示商品的详情
// 1.引入模拟的数据
import goods from '../data/goods'
import { useParams,Link } from 'react-router-dom'

// 6.3.2 引入和redux相关的内容
import { useDispatch } from 'react-redux'
import { addCart } from '../store/modules/cartSlice'

export default function GoodInfo() {
    // 3.使用useParams获取URl中的动态参数。传的脚goodId
    const params = useParams()
    console.log(params);

    // 4.根据传进来的id进行对比 和goods列表中的内容进行对比 如果一样 就显示到页面中
    const goodInfo =goods.find(item => item.id == params.goodId)
    console.log(goodInfo);

    // 6.2 解决受控组件的问题 使用onChange方法 
    const [count,setCount] = useState('0')

    const handleInputChange = (e)=>{
        // 6.2.1 将输入框中的内容变成普通的数字
        const inputValue = Number(e.target.value)
        // 6.2.2 校验输入值 必须大于0
        if(!isNaN(inputValue) && inputValue > 0){
            // 如果校验通过 更新count值
            setCount(inputValue)
        }
    }
    // 6.3.3 使用dispatch
    const dispatch = useDispatch()


    // 6.3.1 添加加入购物车的点击事件
    const handleAddToCart = ()=>{
        // 6.3.4 调用dispatch方法
        if(goodInfo){
            dispatch(addCart({
                id:goodInfo.id,
                title:goodInfo.title,
                price:goodInfo.price,
                img:goodInfo.img,
                num:count
            }))
            alert(`成功加入${count}件 ${goodInfo.title} 到购物车！`)
        }
    }

  return (
    <div>
        <h1>GoodInfo----商品详情页面</h1>
        {/* 2.商品渲染 */}
        {/* 5.根据goodInfo进行内容的渲染 */}
        <p>title: {goodInfo.title}</p>
        <p>price: ${goodInfo.price}</p>
        <img src={goodInfo.img} alt="" style={{width:'200px',height:'200px'}}/>
        {/* 6 实现 数量添加 添加到购物车页面 */}
        {/* 6.1 添加输入框 */}
        <div>
            <label htmlFor="quantity">number: </label>
            <input 
                type="number" 
                name="" 
                id="quantity" 
                // value='0' 
                value={count}
                onChange = {handleInputChange}
                min='1' 
                style={{width:'80px',padding:'5px',textAlign:'center'}}/>
                {/* 6.3 添加 加入购物车的按钮 加入购物车的时候要把当前这个商品的一些信息传过去 到cart页面读取 */}
                <button onClick={handleAddToCart}>加入购物车</button>

            {/* 7.跳转到购物车页面 */}
            <Link to="/cart">
                <button>去购物车</button>
            </Link>
        </div>
    </div>
  )
}
