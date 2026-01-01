import styles from "../styling/everynigerianheader.module.css"

function EveryNigerianHeader() {

    return (
        <div className={styles.header}>
            every<span style={{
                color: "green"
            }}>nigerian</span>
        </div>
    )
};

export default EveryNigerianHeader;