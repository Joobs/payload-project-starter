import { Prose } from "../Prose/Prose";
import classNames from "classnames/bind";
import styles from "./Hero.module.css";

const cx = classNames.bind(styles);

export const Hero = ({
  kicker,
  headline,
  text,
}: {
  text?: React.ReactNode;
  headline?: string;
  kicker?: string;
}) => {
  return (
    <div className={cx("container")}>
      <div className={cx("inner")}>
        <div className={cx("hero")}>
          {(headline || kicker) && (
            <div className={cx("header")}>
              {headline && <h1 className={cx("headline")}>{headline}</h1>}
              {kicker && <span className={cx("kicker")}>{kicker}</span>}
            </div>
          )}
          {text && <Prose size="base">{text}</Prose>}
        </div>
      </div>
    </div>
  );
};
