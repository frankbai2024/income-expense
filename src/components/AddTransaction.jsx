import { useState, useContext } from "react";
import { GlobalContext } from "../context/GlobalState"; //引用GlobalProvider这个实例
const AddTransaction = () => {
  const { addTransaction } = useContext(GlobalContext);//通过useContext拿到globalContext里的addTransaction函数
  const [text, setText] = useState("");
  const [amount, setAmount] = useState(0);
  const onSubmit = (e) => {
    e.preventDefault();//阻止默认提交行为,防止页面刷新自动跳转
    const newTransaction = {
      id: Math.floor(Math.random() * 100000000), //生成随机ID
      text,
      amount: +amount //把字符串转换成数字
    }
    addTransaction(newTransaction);
  };
  return (
    <div>
      <h3>ADD TRANSACTION</h3>
      <form onSubmit={onSubmit}>
        <div className="form-control">
          <label >TEXT</label>
          <input type="text" value={text}
            placeholder="ENTER TEXT"
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <div className="form-control">
          <label >AMOUNT</label>
          <input type="number" value={amount}
            placeholder="ENTER AMOUNT"
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <button className="btn">ADD TRANSACTION</button>
      </form>
    </div>
  )
};

export default AddTransaction;