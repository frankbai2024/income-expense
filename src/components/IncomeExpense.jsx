//用useContext问globalContext这个实例拿数据
import { useContext, useEffect, useState } from 'react';
import { GlobalContext } from '../context/GlobalState';

const IncomeExpense = () => {
  const { transactions } = useContext(GlobalContext);
  const [money, setMoney] = useState({
    income: 0,
    expense: 0
  })
  //每次transaction有变化时，都重新计算
  useEffect(() => {
    const amounts = transactions.map((Transaction) => Transaction.amount);
    const income = amounts
      .filter(item => item >= 0)
      .reduce((acc, item) => (acc += item), 0)
      .toFixed(2);
    console.log("total income:", income);
    const expense = (amounts
      .filter(item => item < 0)
      .reduce((acc, item) => (acc += item), 0) * -1)
      .toFixed(2);
    console.log("total expense:", expense);

    setMoney({
      income,
      expense,
    });

  }, [transactions])
  return (
    <div className="inc-exp-container">
      <div>
        <h4>Income</h4>
        <p id="money-plus" className='money plus'>${money.income}</p>
      </div>
      <div>
        <h4>Expense</h4>
        <p id="money-minus" className='money minus'>${money.expense}</p>
      </div>
    </div>
  )
};

export default IncomeExpense;