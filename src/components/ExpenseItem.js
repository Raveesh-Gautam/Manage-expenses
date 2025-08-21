import { Edit2, Trash } from "lucide-react";
import styles from "./ExpenseItem.module.css";

const ExpenseItem = ({
  amount,
  desc,
  category,
  date,
  onEdit,
  onDelete,

}) => {
  return (
    <div className={styles.mainCard}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h3 className={styles.title}>{category}</h3>
          <span className={styles.amount}>₹{amount}</span>
        </div>
        <p className={styles.desc}>{desc}</p>
        <div className={styles.footer}>
          <span className={styles.date}>{date}</span>
          <div className={styles.actions}>
            <button className={styles.iconBtn} onClick={onEdit}>
              <Edit2 size={18} />
            </button>
            <button className={styles.iconBtn} onClick={onDelete}>
              <Trash size={18} />
            </button>
           
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseItem;
