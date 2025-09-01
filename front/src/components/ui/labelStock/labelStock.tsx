import React, { FC } from "react";
import styles from "./labelStock.module.css"

interface LabelStockProps {
    stock?: number;
}

const LabelStock: FC<LabelStockProps> = ({ stock }) => {
    return(
        <span className={styles.spanroot}>{stock} disponibles</span>
    )
}
export default LabelStock;