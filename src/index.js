import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';
// 1.使用BrowserRouter 将App包裹
import {BrowserRouter} from 'react-router-dom'
// 3.引入redux到内容
import { Provider } from 'react-redux';
import store from './store/store';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    // 3.1 使用Provider包裹app. 然后到GoodInfo页面使用仓库的方法
    <Provider store={store}>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </Provider>
    
  
  
);
// 2.到页面中去看一下路由是否成功





// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

