import { useContext, useEffect, useState } from "react";
import { GlobalContext } from "../context/GlobalState";

//引用GlobalProvider这个实例
const Balance = () => {
  const { transactions } = useContext(GlobalContext);
  const [total, setTotal] = useState(0);
  useEffect(() => {
    const amounts = transactions.map((Transaction) => Transaction.amount);
    const id = transactions.map((Transaction) => Transaction.id);
    console.log("amounts: ", id + "--" + amounts);
    const totalAmounts = amounts
      .reduce((acc, item) => (acc += item), 0)
      .toFixed(2);
    setTotal(totalAmounts);
    //console.log("acc:", totalAmounts);
  }, [transactions]);
  return (
    <div>
      <h4>Your Balance</h4>
      <h1 id="balance">${total}</h1>
    </div>
  );
};

export default Balance;