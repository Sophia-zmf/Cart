import React from 'react'
import {Link} from "react-router-dom"
// 商品的渲染
// 1.引入商品列表
import goods from "../data/goods"

export default function Good() {
  // 3.给遍历出来的div添加样式 像卡片一样
  const box = {
    width:'250px',
    height:'300px',
    boxShadow:'0 0 10px #ccc',
    marginBottom:'10px',
    padding:"10px"
    
  }
  return (
    <div>
        <h1>Good--商品页面</h1>
        {/* 2.进行商品的渲染 使用循环遍历 去便利商品 */}
        <div style={{display:'flex',flexWrap:'wrap',width:'1200px',margin:'0 auto',justifyContent:'space-between'}}>
            {goods.map(item=>(
              // 4.点击div携带当前被点击的商品的id 跳转到goodInfo页面
              // 5.到router.js里面 给goodInfo到path添加携带的id
              <Link to={`/goodInfo/${item.id}`} style={{color:'black',textDecoration:'none'}}>
                  <div key={item.id} style={box}>
                      <p>{item.title}</p>
                      <p>${item.price.toFixed(2)}</p>
                      <img src={item.img} alt="" style={{width:'200px',height:'200px'}}/>
                  </div>
              </Link>
            ))}
        </div>
        {/* 6.写完之后 到goodInfo页面进行显示商品的详情 */}
    </div>
  )
}
