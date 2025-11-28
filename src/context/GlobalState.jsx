import React, { createContext, useReducer } from "react";
import AppReducer from "./AppReducer";

const initialState = {
  transactions: [
    { id: 0, text: 'Flower', amount: -20 },
    { id: 1, text: 'Salary', amount: 300 },
    { id: 2, text: 'Book', amount: -10 },
    { id: 3, text: 'Camera', amount: 150 },
  ]
};

//create context创建context实例，可以多个
//固定写法
export const GlobalContext = createContext(initialState);

//provider component包在APP.JS最外层的wraper
export const GlobalProvider = ({ children }) => {
  //functions会在component里被调用，调用时会触发给dispatch,
  //然后会去匹配swtich 里的cases. 更新state.
  const [state, dispatch] = useReducer(AppReducer, initialState)
  //actions
  function deleteTransaction(id) {
    console.log("delete:", id)
    dispatch({
      type: 'DELETE-TRANSACTION',
      payload: id
    });
  }
  function addTransaction(transaction) {
    dispatch({
      type: 'ADD_TRANSACTION',
      payload: transaction
    });
  }
  return (
    <GlobalContext.Provider//固定写法，
      // provider底下的components才可以使用以下的value
      value={{  //包在最顶层,全局所有components都可以用
        transactions: state.transactions,
        deleteTransaction,
        addTransaction,
      }}
    >
      {children}
    </GlobalContext.Provider>
  )
};
// 不要在 .js 里写 JSX，统一用 .jsx
// 这是 React 社区约定俗成的写法，避免各种配置冲突。
// 你的 GlobalProvider 本质上是 React 组件，因此用：
//GlobalProvider.jsx