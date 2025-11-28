import { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";
import Transaction from './Transaction';//export default不能打大括号

const TransactionList = () => {
  const { transactions } = useContext(GlobalContext);
  return (
    <div>
      <h3>History</h3>
      <ul className="list" id="list">
        {//如果不想打return 关键字，就用小括号
          transactions.map((transaction) => (
            <Transaction key={transaction.id}
              transaction={transaction} />
          ))
        }
      </ul>
    </div>
  )
};

export default TransactionList;