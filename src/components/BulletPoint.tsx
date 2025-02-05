import { motion } from "framer-motion";

type Props = {
  className: string;
  text: string;
  delay: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  children: any;
};

const BulletPoint = (props: Props) => {
  return (
    <motion.li
      viewport={{ once: true }}
      initial={{ opacity: 0, y: -10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 * props.delay, once: true }}
      className={`${props.className}`}
    >
      {props.text}
      {props.children}
    </motion.li>
  );
};

export default BulletPoint;
